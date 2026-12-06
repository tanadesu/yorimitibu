import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
export const metadata: Metadata = { title: { default: 'よりみち部｜学校の外にも、仲間がいる。', template: '%s｜よりみち部' }, description: '学生が運営する団体や宿、地域のイベントとの出会いを届ける情報ポータルです。', robots: { index: false, follow: false }, openGraph: { title: 'よりみち部', description: '学校の外にも、仲間がいる。', type: 'website', locale: 'ja_JP' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ja"><body><SiteHeader /><main>{children}</main><SiteFooter /></body></html>; }
