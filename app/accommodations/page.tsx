import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { accommodations } from '@/lib/sample-data';
export const metadata: Metadata = { title: '学生が運営する宿', description: '連携団体が運営する宿泊施設を紹介します。' };
export default function AccommodationsPage() { return <section className="listing-page"><span className="section-kicker">STUDENT-RUN STAYS</span><h1>学生が運営する宿</h1><p className="listing-lead">宿をきっかけに、学生や地域の人と出会う。料金・利用条件は確認できた情報のみ掲載します。</p>{accommodations.map((stay) => <Link className="listing-row" key={stay.id} href={`/accommodations/${stay.id}`}><div className="listing-image"><Image src="/images/student-inn.jpg" alt="ゲストハウスのイメージイラスト" fill sizes="(max-width:700px) 100vw, 35vw"/></div><div><small>STUDENT-RUN GUESTHOUSE</small><h2>{stay.name}</h2><p><MapPin size={14}/> {stay.location}</p><span>運営：学生団体たまこまち　／　料金：要確認</span></div><ArrowUpRight size={18}/></Link>)}</section>; }
