'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from 'firebase/auth';
import { collection, deleteDoc, doc, getDoc, getDocs, getFirestore, limit, orderBy, query, serverTimestamp, runTransaction, setDoc, startAfter, where, Timestamp, type QueryDocumentSnapshot } from 'firebase/firestore';
import { organizations } from '@/lib/sample-data';

const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const app = projectId && apiKey ? getApps()[0] ?? initializeApp({projectId, apiKey}) : null;
const db = app && getFirestore(app);
const auth = app && getAuth(app);
const authors = [{id:'portal', name:'よりみち部 編集部'}, ...organizations];
type Section = 'updates' | 'events' | 'articles';
const categories = ['交流会','地域イベント','スポーツ','アウトドア','勉強会','その他'];
const labels = {updates:'活動だより', events:'イベント', articles:'活動レポート'};
type Post = {id:string; authorUid?:string; updatedAt:Timestamp; organizationId:string; body:string; photo:string; date:Date; title?:string; startsAt?:Date; location?:string; category?:string; fee?:string; audience?:string; applicationUrl?:string};

async function smallPhoto(file: File) {
  if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 8 * 1024 * 1024) {
    throw new Error('8MB以下のJPEG・PNG・WebPを選んでください。');
  }
  const bitmap = await createImageBitmap(file);
  try {
    const canvas = document.createElement('canvas');
    for (const side of [900, 640, 400]) {
      const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const ctx = canvas.getContext('2d');
      if (!ctx) break;
      ctx.fillStyle = 'white';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
      const data = canvas.toDataURL('image/jpeg', .72);
      if (data.length <= 180000) return data;
    }
    throw new Error('写真を縮小できませんでした。');
  } finally { bitmap.close(); }
}

export function ActivityFeed({ section = 'updates' }: { section?: Section }) {
  const [allowedIds, setAllowedIds] = useState<string[]>([]);
  const [editing, setEditing] = useState<Post | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const composer = useRef<HTMLDetailsElement>(null);
  function beginEdit(post: Post) {
    setEditing(post);
    setMessage('');
    if (composer.current) {
      composer.current.open = true;
      composer.current.scrollIntoView({block:'start'});
      requestAnimationFrame(() => composer.current?.querySelector<HTMLElement>('input[name="title"], textarea')?.focus({preventScroll:true}));
    }
  }
  const editor = allowedIds.length > 0;
  const isEvent = section === 'events';
  const maxBody = section === 'updates' ? 500 : 5000;
  const [past, setPast] = useState(false);
  const [asOf] = useState(() => Timestamp.now());
  const request = useRef(0);
  const [signedIn, setSignedIn] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [message, setMessage] = useState('');
  const [readError, setReadError] = useState(false);
  const [more, setMore] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const cursor = useRef<QueryDocumentSnapshot | null>(null);
  const load = useCallback(async (append = false) => {
    if (!db) return;
    const current = ++request.current;
    setLoading(true);
    try {
      const page = await getDocs(query(collection(db,section), where('status','==','published'),
        ...(isEvent ? [where('startsAt',past ? '<' : '>=',asOf),orderBy('startsAt',past ? 'desc' : 'asc')] : [orderBy('createdAt','desc')]),
        ...(append && cursor.current ? [startAfter(cursor.current)] : []), limit(11)));
      if (current !== request.current) return;
      const docs = page.docs.slice(0,10);
      const next = docs.map(row => {
        const data = row.data();
        return {id:row.id, authorUid:data.authorUid, updatedAt:data.updatedAt, organizationId:data.organizationId, body:data.body, photo:data.photo, date:data.createdAt.toDate(), title:data.title, startsAt:data.startsAt?.toDate(), location:data.location, category:data.category, fee:data.fee, audience:data.audience, applicationUrl:data.applicationUrl};
      });
      setPosts(previous => append ? [...previous,...next] : next);
      cursor.current = docs[docs.length-1] ?? null;
      setMore(page.size > 10);
      setReadError(false);
    } catch { if (request.current === current) setReadError(true); }
    finally { if (request.current === current) setLoading(false); }
  }, [section,isEvent,past,asOf]);
  useEffect(() => { setPosts([]); setMore(false); void load(); }, [load]);
  useEffect(() => {
    if (!auth || !db) return;
    const database = db;
    let generation = 0;
    const stop = onAuthStateChanged(auth, async user => {
      const current = ++generation;
      setAllowedIds([]);
      setEditing(null);
      setIsAdmin(false);
      setSignedIn(!!user);
      if (!user) return;
      try {
        const profile = await getDoc(doc(database,'users',user.uid));
        const data = profile.data();
        if (current !== generation) return;
        setIsAdmin(data?.role === 'admin');
        setAllowedIds(authors.filter(a =>
          data?.role === 'admin' || (data?.role === 'editor' && a.id !== 'portal' &&
          Array.isArray(data.organizationIds) && data.organizationIds.includes(a.id))
        ).map(a => a.id));
      } catch { if (current === generation) setMessage('投稿権限を確認できませんでした。'); }
    });
    return () => { generation++; stop(); };
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!auth || !db || busy) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    setBusy(true);
    setMessage('');
    try {
      if (!signedIn) {
        await signInWithEmailAndPassword(auth,String(values.get('email')),String(values.get('password')));
        return;
      }
      if (!editor) return;
      const body = String(values.get('body')).trim();
      if (!body || body.length > maxBody) { setMessage(`本文を1〜${maxBody}文字で入力してください。`); return; }
      const file = values.get('photo');
      let photo = values.has('removePhoto') ? '' : editing?.photo ?? '';
      if (file instanceof File && file.size) {
        try { photo = await smallPhoto(file); }
        catch { setMessage('写真を読み込めません。8MB以下のJPEG・PNG・WebPを選んでください。'); return; }
      }
      const field = (name:string) => String(values.get(name) ?? '').trim();
      const applicationUrl = field('applicationUrl');
      if (applicationUrl && !/^https:\/\//i.test(applicationUrl)) {
        setMessage('申込先にはhttpsで始まるURLを指定してください。'); return;
      }
      const details = isEvent ? {
        startsAt: Timestamp.fromDate(new Date(field('startsAt') + ':00+09:00')),
        location:field('location'), category:field('category'), fee:field('fee'),
        audience:field('audience'), applicationUrl
      } : {};
      const content = {...details, ...(section !== 'updates' ? {title:field('title')} : {}),
        body, photo, updatedAt:serverTimestamp()};
      if (editing) {
        const ref = doc(db,section,editing.id);
        await runTransaction(db, async transaction => {
          const current = await transaction.get(ref);
          if (!current.exists() || !editing.updatedAt.isEqual(current.data().updatedAt)) {
            throw new Error('post-changed');
          }
          transaction.update(ref,content);
        });
        setEditing(null);
        setMessage('変更を保存しました。');
      } else {
        await setDoc(doc(collection(db,section)), {...content, organizationId:field('organizationId'),
          authorUid:auth.currentUser!.uid, status:'published',createdAt:serverTimestamp()});
        form.reset();
        setMessage('公開しました。');
      }
      await load();
    } catch (error) {
      if (error instanceof Error && error.message === 'post-changed') {
        setMessage('この投稿は更新または削除されました。入力内容を控え、キャンセルして最新の投稿を開いてください。');
        await load();
        return;
      }
      setMessage(signedIn ? '投稿できませんでした。通信状態と投稿権限をご確認ください。' : 'ログインできませんでした。メールアドレスとパスワードをご確認ください。'); }
    finally { setBusy(false); }
  }
  async function remove(id: string) {
    if (!db || !editor || !window.confirm('この投稿を削除しますか？')) return;
    try { await deleteDoc(doc(db,section,id)); await load(); }
    catch { setMessage('削除できませんでした。'); }
  }
  return <>
    {app && <details ref={composer} className="composer"><summary>{editing ? `${labels[section]}を編集` : editor ? `${labels[section]}を書く` : '投稿者ログイン'}</summary>
      <form key={editing?.id ?? 'new'} onSubmit={submit}>
        {!signedIn ? <>
          <label>メールアドレス<input name="email" type="email" autoComplete="username" required/></label>
          <label>パスワード<input name="password" type="password" autoComplete="current-password" required/></label>
          <button disabled={busy}>ログイン</button>
          <button type="button" onClick={async event => {
            const email = event.currentTarget.form?.querySelector<HTMLInputElement>('input[name="email"]');
            if (!email?.reportValidity() || !auth) return;
            try {
              await sendPasswordResetEmail(auth, email.value.trim());
              setMessage('登録済みの場合、パスワード設定用のメールが届きます。');
            } catch { setMessage('メールを送信できませんでした。時間をおいてお試しください。'); }
          }}>初回のパスワード設定・再設定</button>
        </> : <>
          {editor ? <>
            <label>発信元<select name="organizationId" disabled={!!editing} defaultValue={editing?.organizationId}>{authors.filter(a => allowedIds.includes(a.id)).map(a => <option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
            {section !== 'updates' && <label>タイトル<input name="title" defaultValue={editing?.title} maxLength={100} required/></label>}
            {isEvent && <>
              <label>開催日時（日本時間）<input name="startsAt" defaultValue={editing?.startsAt && new Date(editing.startsAt.getTime() + 9 * 3600000).toISOString().slice(0,16)} type="datetime-local" required/></label>
              <label>開催場所<input name="location" defaultValue={editing?.location} maxLength={160} required/></label>
              <label>カテゴリー<select name="category" defaultValue={editing?.category}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
              <label>参加対象<input name="audience" defaultValue={editing?.audience} maxLength={120} required/></label>
              <label>参加費<input name="fee" defaultValue={editing?.fee} maxLength={80} required/></label>
              <label>公式申込先（任意）<input type="url" name="applicationUrl" defaultValue={editing?.applicationUrl} maxLength={1000} placeholder="https://"/></label>
            </>}
            <label>本文（{maxBody}文字まで）<textarea name="body" defaultValue={editing?.body} rows={5} maxLength={maxBody} required/></label>
            <label>写真1枚（任意）<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"/></label>
            {editing?.photo && <label><span><input style={{width:'auto'}} type="checkbox" name="removePhoto"/> 現在の写真を削除</span></label>}
            {editing && <button type="button" disabled={busy} onClick={() => { setEditing(null); setMessage(''); }}>キャンセル</button>}
            <button disabled={busy}>{busy ? '送信中…' : editing ? '変更を保存' : '公開する'}</button>
          </> : <p>投稿するには運営による団体アカウントの登録が必要です。</p>}
          <button type="button" onClick={() => auth && signOut(auth)}>ログアウト</button>
        </>}
      </form>
    </details>}
    <div role="status">{message}</div>
    {readError && <p role="alert">投稿を読み込めませんでした。 <button onClick={() => load()} disabled={loading}>再読み込み</button></p>}
    {isEvent && <div className="event-switch" role="group" aria-label="開催時期">
      <button type="button" aria-pressed={!past} onClick={() => setPast(false)}>開催予定</button>
      <button type="button" aria-pressed={past} onClick={() => setPast(true)}>過去のイベント</button>
    </div>}
    {loading && <p role="status">読み込み中…</p>}
    {section !== 'updates' && !loading && !readError && !posts.length && <p>現在、掲載中の{isEvent && past ? '過去のイベント' : labels[section]}はありません。</p>}
    {posts.map(post => <article className="dispatch" key={post.id}>
      <div className="dispatch-meta"><strong>{authors.find(a => a.id === post.organizationId)?.name ?? '学生団体'}</strong>
        <time dateTime={post.date.toISOString()}>{post.date.toLocaleDateString('ja-JP',{timeZone:'Asia/Tokyo',dateStyle:'long'})}</time></div>
      {post.title && <h2>{post.title}</h2>}
      {post.startsAt && <dl className="event-facts">
        <dt>開催日時</dt><dd>{post.startsAt.toLocaleString('ja-JP',{timeZone:'Asia/Tokyo',dateStyle:'long',timeStyle:'short'})}（日本時間）</dd>
        <dt>場所</dt><dd>{post.location}</dd><dt>カテゴリー</dt><dd>{post.category}</dd>
        <dt>参加対象</dt><dd>{post.audience}</dd><dt>参加費</dt><dd>{post.fee}</dd>
      </dl>}
      <p>{post.body}</p>
      {post.applicationUrl?.startsWith('https://') && <a href={post.applicationUrl} rel="noopener noreferrer" target="_blank">公式の申込窓口を開く ↗</a>}
      {post.photo && <picture><img loading="lazy" src={post.photo} alt="投稿に添えられた写真"/></picture>}
      {allowedIds.includes(post.organizationId) && (isAdmin || post.authorUid === auth?.currentUser?.uid) &&
        <button type="button" disabled={busy} onClick={() => beginEdit(post)}>編集</button>}
      {allowedIds.includes(post.organizationId) && <button onClick={() => remove(post.id)}>削除</button>}
    </article>)}
    {more && <button disabled={loading} onClick={() => load(true)}>以前の投稿を読む</button>}
  </>;
}
