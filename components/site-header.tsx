import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Menu } from 'lucide-react';
const links = [['団体を探す', '/organizations'], ['宿を探す', '/accommodations'], ['活動だより', '/updates'], ['イベント', '/events'], ['活動レポート', '/reports'], ['このサイトについて', '/about']];
export function SiteHeader() { return <header className="site-header"><Link href="/" className="brand" aria-label="よりみち部 ホーム"><Image src="/icon.svg" alt="" width={36} height={36} unoptimized /><span>よりみち部<small>STUDENT CONNECTIONS</small></span></Link><nav className="desktop-nav" aria-label="メインナビゲーション">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav><Link className="header-cta" href="/organizations">出会いを探す <ArrowUpRight size={15} /></Link><details className="mobile-nav"><summary><Menu aria-hidden="true" size={20}/>メニュー</summary><nav aria-label="モバイルナビゲーション">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav></details></header>; }
