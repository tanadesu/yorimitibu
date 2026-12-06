import type { Metadata } from 'next';
import { ActivityFeed } from '../updates/activity-feed';
import '../updates/updates.css';

export const metadata: Metadata = { title: 'イベント', description: '学生団体とよりみち部が開催するイベントの案内。' };

export default function EventsPage() {
  return <section className="updates">
    <header><h1>イベント</h1><p>学生団体やよりみち部が開く交流会、まち歩き、地域の催し。</p></header>
    <ActivityFeed section="events" />
  </section>;
}
