import type { Metadata } from 'next';
import { CalendarDays } from 'lucide-react';
import Link from 'next/link';
export const metadata: Metadata = { title: 'イベント', description: '連携団体から確認できたイベント情報を掲載します。' };
export default function EventsPage() { return <section className="empty-info"><CalendarDays size={28}/><span className="section-kicker">EVENTS</span><h1>開催予定のイベント</h1><p>現在、開催日時を確認できるイベント情報はありません。<br/>やぼさんぽや体験プランの最新情報は、公式サイトをご確認ください。</p><a href="https://kokotamaya.com/" target="_blank" rel="noopener noreferrer">ここたまや公式サイトを見る ↗</a><Link href="/">トップページへ</Link></section>; }
