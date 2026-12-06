import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = { title: 'このサイトについて', description: '学生団体と地域の活動との出会いを紹介する独立した情報ポータルです。' };
export default function AboutPage() { return <section className="empty-info about-info"><span className="section-kicker">ABOUT THIS PORTAL</span><h1><span className="heading-phrase">学校の外にも、</span><wbr/><span className="heading-phrase">仲間がいる。</span></h1><p>このサイトは、学生が運営する団体や宿、地域での活動との出会いを紹介する独立した情報ポータルです。学校の公式サイトではありません。</p><p>現在の連携団体は、東京都国立市・谷保を拠点とする学生団体たまこまちです。各情報は団体の公式ページを確認し、未確認事項は「要確認」と表示しています。</p><Link href="/organizations/tamakomachi">学生団体たまこまちの紹介 ↗</Link></section>; }
