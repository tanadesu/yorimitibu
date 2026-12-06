import type { Accommodation, Article, Event, Organization, Recruitment } from './types';
const officialContent = { status: 'published' as const, createdAt: '2026-12-05', updatedAt: '2026-12-05' };

// Verified public information from 学生団体たまこまち's official About page.
export const organizations: Organization[] = [
  {
    ...officialContent,
    id: 'tamakomachi',
    name: '学生団体たまこまち',
    region: '関東',
    prefecture: '東京都',
    summary: 'ゲストハウスここたまやの運営を中心に、国立・谷保の地域コミュニティを大切に活動しています。',
    activities: ['ゲストハウス運営', 'ローカルツアー「やぼさんぽ」', '地域イベント', '農業体験'],
    accommodationIds: ['kokotamaya'],
    officialWebsite: 'https://kokotamaya.com/about/',
    isSample: false,
  },
];

export const accommodations: Accommodation[] = [
  {
    ...officialContent,
    id: 'kokotamaya',
    name: 'ゲストハウスここたまや',
    organizationId: 'tamakomachi',
    location: '東京都国立市谷保',
    address: '東京都国立市谷保4372-1',
    priceGuide: '要確認',
    features: ['空き家だったアパートをリノベーション', 'レトロな雰囲気', '個性豊かな3部屋', '農業体験などの体験プラン'],
    highSchoolPolicy: '要確認',
    images: [],
    officialWebsite: 'https://kokotamaya.com/',
    informationSource: 'https://kokotamaya.com/about/',
    isSample: false,
  },
];

// The About page does not provide dated upcoming events, formal calls for members, or visit reports.
// Keep these collections empty until confirmed information is supplied.
export const events: Event[] = [];
export const recruitments: Recruitment[] = [];
export const articles: Article[] = [];
