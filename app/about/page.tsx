import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'このサイトについて',
  description: 'よりみち部は、学生団体同士が地域を越えて活動を知り合える場所です。'
};

export default function AboutPage() {
  return (
    <section className="empty-info about-info">
      <h1>よりみち部について</h1>
      <p>よりみち部は、学生団体同士が地域を越えて活動を知り合える場所です。ほかの団体が企画したイベントに足を運んだり、自分たちの取り組みをレポートにして届けたりできます。</p>
      <p>団体紹介では、活動しているまちや、学生が運営する宿も紹介しています。学生団体に所属していない方も自由にご覧いただけます。</p>
      <Link href="/organizations">学生団体を探す ↗</Link>
      <Link href="/updates">活動だよりを読む ↗</Link>
    </section>
  );
}
