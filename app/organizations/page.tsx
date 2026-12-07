import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { organizations } from '@/lib/sample-data';
export const metadata: Metadata = { title: '学生団体一覧', description: '全国各地で活動する学生団体の紹介と、それぞれの活動拠点。' };
export default function OrganizationsPage() { return <section className="listing-page"><span className="section-kicker">OUR CONNECTIONS</span><h1>学生団体を探す</h1><p className="listing-lead">活動している地域や取り組みから、気になる団体を見つけてみてください。</p>{organizations.map((org) => <Link className="listing-row" key={org.id} href={`/organizations/${org.id}`}><div className="listing-image"><Image src="/images/student-gathering.jpg" alt="学生と地域の人々の交流イラスト" fill sizes="(max-width:700px) 100vw, 35vw"/></div><div><small>STUDENT ORGANIZATION</small><h2>{org.name}</h2><p><MapPin size={14}/> {org.prefecture} 国立・谷保</p><span>{org.summary}</span></div><ArrowUpRight size={18}/></Link>)}</section>; }
