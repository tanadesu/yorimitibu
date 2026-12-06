import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = { title: '活動レポート', description: '学生団体を訪問した活動レポートを掲載します。' };
export default function ReportsPage() { return <section className="empty-info"><span className="section-kicker">FIELD NOTES</span><h1>活動レポート</h1><p>現在、掲載できる活動レポートはありません。<br/>訪問・交流の記録ができ次第、こちらで紹介します。</p><Link href="/organizations/tamakomachi">たまこまちの紹介を見る ↗</Link></section>; }
