import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = { title: 'ボランティア・参加募集', description: '連携団体の活動メンバーやボランティアの募集情報です。' };
export default function RecruitmentsPage() { return <section className="empty-info"><span className="section-kicker">JOIN IN</span><h1>ボランティア・参加募集</h1><p>現在、公開できる募集情報はありません。<br/>募集内容・応募方法を団体に確認でき次第、こちらに掲載します。</p><Link href="/organizations">連携団体を見る ↗</Link></section>; }
