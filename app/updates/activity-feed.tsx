'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from 'firebase/auth';
import { collection, deleteDoc, doc, getDoc, getDocs, getFirestore, limit, orderBy, query, serverTimestamp, setDoc, startAfter, where, type QueryDocumentSnapshot } from 'firebase/firestore';
import { organizations } from '@/lib/sample-data';

const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const app = projectId && apiKey ? getApps()[0] ?? initializeApp({projectId, apiKey}) : null;
const db = app && getFirestore(app);
const auth = app && getAuth(app);
const authors = [{id:'portal', name:'よりみち部 編集部'}, ...organizations];
type Post = {id:string; organizationId:string; body:string; photo:string; date:Date};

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

export function ActivityFeed() {
  const [editor, setEditor] = useState(false);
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
    setLoading(true);
    try {
      const page = await getDocs(query(collection(db,'updates'), where('status','==','published'), orderBy('createdAt','desc'),
        ...(append && cursor.current ? [startAfter(cursor.current)] : []), limit(11)));
      const docs = page.docs.slice(0,10);
      const next = docs.map(row => {
        const data = row.data();
        return {id:row.id, organizationId:data.organizationId, body:data.body, photo:data.photo, date:data.createdAt.toDate()};
      });
      setPosts(previous => append ? [...previous,...next] : next);
      cursor.current = docs[docs.length-1] ?? null;
      setMore(page.size > 10);
      setReadError(false);
    } catch { setReadError(true); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    if (!auth || !db) return;
    const database = db;
    let generation = 0;
    const stop = onAuthStateChanged(auth, async user => {
      const current = ++generation;
      setEditor(false);
      setSignedIn(!!user);
      if (!user) return;
      try {
        const profile = await getDoc(doc(database,'users',user.uid));
        if (current === generation) setEditor(profile.data()?.role === 'admin');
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
      if (!body || body.length > 500) { setMessage('本文を1〜500文字で入力してください。'); return; }
      const file = values.get('photo');
      let photo = '';
      if (file instanceof File && file.size) {
        try { photo = await smallPhoto(file); }
        catch { setMessage('写真を読み込めません。8MB以下のJPEG・PNG・WebPを選んでください。'); return; }
      }
      await setDoc(doc(collection(db,'updates')), {organizationId:String(values.get('organizationId')),body,photo,
        status:'published',createdAt:serverTimestamp(),updatedAt:serverTimestamp()});
      form.reset();
      setMessage('公開しました。');
      await load();
    } catch { setMessage(signedIn ? '投稿できませんでした。通信状態と投稿権限をご確認ください。' : 'ログインできませんでした。メールアドレスとパスワードをご確認ください。'); }
    finally { setBusy(false); }
  }
  async function remove(id: string) {
    if (!db || !editor || !window.confirm('この投稿を削除しますか？')) return;
    try { await deleteDoc(doc(db,'updates',id)); await load(); }
    catch { setMessage('削除できませんでした。'); }
  }
  return <>
    {app && <details className="composer"><summary>{editor ? '活動だよりを書く' : '投稿者ログイン'}</summary>
      <form onSubmit={submit}>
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
            <label>発信元<select name="organizationId">{authors.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}</select></label>
            <label>近況（500文字まで）<textarea name="body" rows={4} maxLength={500} required/></label>
            <label>写真1枚（任意）<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"/></label>
            <button disabled={busy}>{busy ? '送信中…' : '公開する'}</button>
          </> : <p>投稿には管理者権限が必要です。</p>}
          <button type="button" onClick={() => auth && signOut(auth)}>ログアウト</button>
        </>}
      </form>
    </details>}
    <div role="status">{message}</div>
    {readError && <p role="alert">投稿を読み込めませんでした。 <button onClick={() => load()} disabled={loading}>再読み込み</button></p>}
    {posts.map(post => <article className="dispatch" key={post.id}>
      <div className="dispatch-meta"><strong>{authors.find(a => a.id === post.organizationId)?.name ?? '連携団体'}</strong>
        <time dateTime={post.date.toISOString()}>{post.date.toLocaleDateString('ja-JP',{timeZone:'Asia/Tokyo',dateStyle:'long'})}</time></div>
      <p>{post.body}</p>
      {post.photo && <picture><img loading="lazy" src={post.photo} alt="投稿に添えられた写真"/></picture>}
      {editor && <button onClick={() => remove(post.id)}>削除</button>}
    </article>)}
    {more && <button disabled={loading} onClick={() => load(true)}>以前の投稿を読む</button>}
  </>;
}
