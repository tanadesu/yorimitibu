import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { organizations } from '@/lib/sample-data';

export function JourneyMap() {
  const partner = organizations[0];
  return <section className="map-section" id="map" aria-labelledby="map-title">
    <div className="map-intro"><div><span className="section-kicker">ORGANIZATIONS ACROSS JAPAN</span><h2 id="map-title"><span className="heading-phrase">全国の</span><wbr/><span className="heading-phrase"><em>連携学生団体</em></span></h2></div><p>地域や活動から、学生との出会いを探せます。現在の掲載団体：1。<small>ポスター風の日本地図はイメージです。実際の所在地を確認した団体のみ掲載します。</small></p></div>
    <article className="hub-preview"><div className="preview-image"><Image src="/images/student-gathering.jpg" alt="学生と地域の人が地図を囲んで交流するイラスト" fill sizes="(max-width: 700px) 100vw, 42vw" /></div><div className="preview-copy"><span className="preview-label"><MapPin size={13}/> 東京都 国立・谷保</span><h3>{partner.name}</h3><p>{partner.summary}</p><div className="preview-tags">{partner.activities.map((activity) => <span key={activity}>{activity}</span>)}</div><Link href="/organizations/tamakomachi">団体の紹介を見る <ArrowUpRight size={15}/></Link></div></article>
  </section>;
}
