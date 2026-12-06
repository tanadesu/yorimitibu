import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { JourneyMap } from '@/components/journey-map';
import { accommodations, organizations } from '@/lib/sample-data';

const partner = organizations[0];
const stay = accommodations[0];
const discoverySections = [
  { number: '01', title: '活動だより', detail: '学生団体と編集部から届いた近況を読む。', tag: 'UPDATES', href: '/updates', status: '新着投稿' },
  { number: '02', title: 'イベント・交流会', detail: '地域の学生や人々と出会う機会を、開催情報と一緒に紹介します。', tag: 'EVENTS', href: '/events', status: '掲載準備中' },
  { number: '03', title: 'ボランティア・参加募集', detail: '活動への参加方法や募集条件を、団体ごとに確認できるようにします。', tag: 'JOIN IN', href: '/recruitments', status: '掲載準備中' },
  { number: '04', title: '訪問・活動レポート', detail: '実際に訪れた学生の声や、地域での経験を記事で届けます。', tag: 'FIELD NOTES', href: '/reports', status: '記事準備中' },
];

export default function Home() {
  return <>
    <div className="sample-strip"><span className="sample-dot" />学生団体・地域活動との出会いをつくるポータル　／　現在の掲載団体 1</div>
    <section className="poster-hero relative">
      <div className="poster-copy"><span className="poster-number">STUDENT CONNECTIONS　/　EXPLORE JAPAN</span><h1><span>学校の外にも、</span><em>仲間がいる。</em></h1><p>全国のまちへ。学校の外の仲間に会いに行こう。</p><Link href="/organizations" className="poster-action">連携団体を探す <ArrowRight size={16}/></Link><span className="poster-side-note">A JOURNEY STARTS WITH CURIOSITY</span></div>
      <div className="poster-artwork"><Image src="/images/japan-journey-poster.jpg" alt="日本列島と旅する学生、宿、列車、地域の風景を描いた観光ポスター風イラスト" fill priority sizes="(max-width: 700px) 100vw, 64vw" /></div>
      <span className="poster-caption">JAPAN STUDENT CONNECTIONS <i>— ILLUSTRATION</i></span>
    </section>
    <JourneyMap />
    <section className="story-section" id="partner"><div className="story-image"><Image src="/images/student-gathering.jpg" alt="学生と地域の人がテーブルを囲んで話すイメージイラスト" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="story-copy"><span className="section-kicker">WHY WE CONNECT</span><h2><span className="heading-phrase">旅の目的地に、</span><wbr/><span className="heading-phrase">人との出会いを。</span></h2><p className="story-lead">宿を見つけるだけじゃない。そのまちで活動する学生に会い、一緒に何かをやってみる。</p><p>全国の学生団体、学生が運営する宿、地域のイベントや参加募集をひとつの場所に。学校の外で生まれるつながりが、新しい一歩のきっかけになります。</p><Link href="/about">このサイトについて <ArrowUpRight size={15}/></Link></div></section>
    <section className="activity-section"><div className="activity-head"><span className="section-kicker">FIND YOUR NEXT STEP</span><h2><span className="heading-phrase">出会った先で、</span><wbr/><span className="heading-phrase">参加してみる。</span></h2><p>団体から確認できた情報を、イベント・募集・レポートとして掲載します。</p><Image className="activity-sketch" src="/images/field-trip.jpg" alt="地域を訪ねる学生たちのイメージイラスト" width={430} height={323} /></div><div className="activity-list">{discoverySections.map((item) => <Link className="discovery-row" key={item.number} href={item.href}><span className="activity-number">{item.number}</span><div><small>{item.tag}　/　{item.status}</small><h3>{item.title}</h3><p>{item.detail}</p></div><ArrowUpRight size={18}/></Link>)}</div></section>
    <section className="inn-section"><div className="inn-copy"><span className="section-kicker">STUDENT-RUN STAYS</span><h2><span className="heading-phrase">まちに出会う、</span><wbr/><span className="heading-phrase"><em>旅の拠点。</em></span></h2><p>学生が運営する宿は、地域の人や旅人とつながる場所。現在掲載中の施設情報をご紹介します。</p><strong className="inn-name">ゲストハウスここたまや</strong><p>学生団体たまこまちが運営。レトロな雰囲気と個性豊かな3部屋が公式ページで紹介されています。</p><div className="stay-location"><MapPin size={15}/><span>{stay.address}<small>東京都国立市谷保</small></span></div><Link href="/accommodations/kokotamaya">施設情報を見る <ArrowRight size={15}/></Link><small>料金・チェックイン・高校生の宿泊条件は要確認です。</small></div><div className="inn-image"><Image src="/images/student-inn.jpg" alt="学生スタッフが旅人を迎える小さな宿のイメージイラスト" fill sizes="(max-width: 700px) 100vw, 55vw" /></div><span className="inn-index">A PLACE TO MEET　/　01</span></section>
    <section className="partner-cta"><span>GROWING CONNECTIONS</span><h2><span className="heading-phrase">全国の学生団体と、</span><wbr/><span className="heading-phrase">つながっていく。</span></h2><p>現在の掲載団体は1団体です。地域や活動の情報を、確認しながら少しずつ増やしていきます。</p><Link href="/organizations">連携団体を見る <ArrowUpRight size={16}/></Link></section>
  </>;
}
