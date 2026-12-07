import type { Metadata } from 'next';
import { ActivityFeed } from '../updates/activity-feed';
import '../updates/updates.css';

export const metadata: Metadata = { title: '活動レポート', description: '学生団体とよりみち部による活動や訪問の記録。' };

export default function ReportsPage() {
  return <section className="updates">
    <header><h1>活動レポート</h1><p>地域で取り組んだ活動や、訪問先での出会いの記録。</p></header>
    <ActivityFeed section="articles" />
  </section>;
}
