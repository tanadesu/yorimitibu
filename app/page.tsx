import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { JourneyMap } from '@/components/journey-map';
import { accommodations, organizations } from '@/lib/sample-data';

const stay = accommodations[0];
const discoverySections = [
  { number: '01', title: '活動だより', detail: '学生団体と編集部から届いた近況を読む。', tag: 'UPDATES', href: '/updates', status: '新着投稿' },
  { number: '02', title: 'イベント・交流会', detail: '地域の学生や人々と出会う機会を、開催情報と一緒に紹介します。', tag: 'EVENTS', href: '/events', status: '開催情報' },
  { number: '03', title: 'ボランティア・参加募集', detail: '活動への参加方法や募集条件を、団体ごとに確認できるようにします。', tag: 'JOIN IN', href: '/recruitments', status: '掲載準備中' },
  { number: '04', title: '活動レポート', detail: '企画した学生が、当日の様子や取り組んでみて気づいたことをつづります。', tag: 'FIELD NOTES', href: '/reports', status: '活動記録' },
];

export default function Home() {
  return <>
    <div className="sample-strip"><span className="sample-dot" />学生団体・地域活動との出会いをつくるポータル　／　掲載中の学生団体 {organizations.length}団体</div>
    <section className="poster-hero relative">
      <div className="poster-copy"><span className="poster-number">STUDENT CONNECTIONS　/　EXPLORE JAPAN</span><h1><span>学生団体が、</span><em>出会う場所。</em></h1><p>ほかのまちの学生は、どんな活動をしているんだろう。気になる団体を見つけたら、イベントをのぞいてみよう。</p><Link href="/organizations" className="poster-action">学生団体を探す <ArrowRight size={16}/></Link><span className="poster-side-note">A JOURNEY STARTS WITH CURIOSITY</span></div>
      <div className="poster-artwork"><Image src="/images/japan-journey-poster.jpg" alt="日本列島と旅する学生、宿、列車、地域の風景を描いた観光ポスター風イラスト" fill priority sizes="(max-width: 700px) 100vw, 64vw" /></div>
      <span className="poster-caption">JAPAN STUDENT CONNECTIONS <i>— ILLUSTRATION</i></span>
    </section>
    <JourneyMap />
    <section className="story-section" id="partner"><div className="story-image"><Image src="/images/student-gathering.jpg" alt="学生と地域の人がテーブルを囲んで話すイメージイラスト" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="story-copy"><span className="section-kicker">WHY WE CONNECT</span><h2><span className="heading-phrase">旅の目的地に、</span><wbr/><span className="heading-phrase">人との出会いを。</span></h2><p className="story-lead">「うちの団体でもやってみたい」。そんな企画に出会ったら、主催する学生の話を聞きに行こう。</p><p>活動だよりには日々の工夫を、イベントには次の集まりの案内を。自分たちの取り組みも、ほかのまちの学生に届けられます。</p><Link href="/about">このサイトについて <ArrowUpRight size={15}/></Link></div></section>
    <section className="activity-section"><div className="activity-head"><span className="section-kicker">FIND YOUR NEXT STEP</span><h2><span className="heading-phrase">出会った先で、</span><wbr/><span className="heading-phrase">参加してみる。</span></h2><p>ほかの団体の催しに参加したり、自分たちの活動を紹介したりできます。</p><Image className="activity-sketch" src="/images/field-trip.jpg" alt="地域を訪ねる学生たちのイメージイラスト" width={430} height={323} /></div><div className="activity-list">{discoverySections.map((item) => <Link className="discovery-row" key={item.number} href={item.href}><span className="activity-number">{item.number}</span><div><small>{item.tag}　/　{item.status}</small><h3>{item.title}</h3><p>{item.detail}</p></div><ArrowUpRight size={18}/></Link>)}</div></section>
    <section className="inn-section"><div className="inn-copy"><span className="section-kicker">STUDENT-RUN STAYS</span><h2><span className="heading-phrase">まちに出会う、</span><wbr/><span className="heading-phrase"><em>旅の拠点。</em></span></h2><p>学生が運営する宿は、地域の人や旅人とつながる場所。現在掲載中の施設情報をご紹介します。</p><strong className="inn-name">ゲストハウスここたまや</strong><p>学生団体たまこまちが運営。レトロな雰囲気と個性豊かな3部屋が公式ページで紹介されています。</p><div className="stay-location"><MapPin size={15}/><span>{stay.address}<small>東京都国立市谷保</small></span></div><Link href="/accommodations/kokotamaya">施設情報を見る <ArrowRight size={15}/></Link><small>料金・チェックイン・高校生の宿泊条件は要確認です。</small></div><div className="inn-image"><Image src="/images/student-inn.jpg" alt="学生スタッフが旅人を迎える小さな宿のイメージイラスト" fill sizes="(max-width: 700px) 100vw, 55vw" /></div><span className="inn-index">A PLACE TO MEET　/　01</span></section>
    <section className="partner-cta"><span>GROWING CONNECTIONS</span><h2><span className="heading-phrase">全国の学生団体と、</span><wbr/><span className="heading-phrase">つながっていく。</span></h2><p>活動だよりで、ほかの団体の近況を読んだり、自分たちのまちの出来事を伝えたりできます。</p><Link href="/updates">活動だよりを開く <ArrowUpRight size={16}/></Link></section>
  </>;
}
