import type { Metadata } from 'next';
import Link from 'next/link';
import { ActivityFeed } from './activity-feed';
import './updates.css';

export const metadata: Metadata = {
  title: '活動だより',
  description: 'よりみち部と学生団体から届く、写真と短い近況のお知らせ。'
};

export default function UpdatesPage() {
  return <section className="updates">
    <header><h1>活動だより</h1><p>学生団体の活動や、まちでの出会いを写真と短い言葉で。</p></header>
    <ActivityFeed />
    <article className="dispatch">
      <div className="dispatch-meta"><strong>よりみち部 編集部</strong><time dateTime="2026-12-06">2026年12月6日</time></div>
      <p>東京・谷保でゲストハウスを運営する「学生団体たまこまち」の紹介を掲載しています。まちを歩く「やぼさんぽ」も、学生たちの活動のひとつです。</p>
      <Link href="/organizations/tamakomachi">たまこまちの活動を読む →</Link>
    </article>
  </section>;
}
