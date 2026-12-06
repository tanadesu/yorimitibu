export type PublicationStatus = 'draft' | 'published' | 'archived';
export type ContentBase = {
  id: string;
  status: PublicationStatus;
  createdAt: string;
  updatedAt: string;
};
export type Organization = ContentBase & {
  name: string;
  region: string;
  prefecture?: string;
  summary: string;
  activities: string[];
  accommodationIds: string[];
  heroImage?: string;
  officialWebsite?: string;
  isSample: boolean;
};
export type Accommodation = ContentBase & {
  name: string;
  organizationId: string;
  location: string;
  address?: string;
  access?: string;
  priceGuide: string;
  features: string[];
  highSchoolPolicy: string;
  images: string[];
  officialWebsite?: string;
  informationSource?: string;
  isSample: boolean;
};
export type Event = ContentBase & {
  title: string;
  organizationId: string;
  startsAt: string;
  location: string;
  category: '交流会' | '地域イベント' | 'スポーツ' | 'アウトドア' | '勉強会' | 'その他';
  participationFee: string;
  audience: string;
  recruitmentStatus: string;
  image?: string;
  isSample: boolean;
};
export type Recruitment = ContentBase & {
  title: string;
  organizationId: string;
  activity: string;
  location: string;
  period: string;
  requirements: string;
  deadline: string;
  applicationMethod: string;
};
export type Article = ContentBase & { title: string; organizationId: string; excerpt: string; publishedAt: string; image?: string };
export type Announcement = ContentBase & { title: string; body: string; publishedAt: string };
export type AdminUser = { uid: string; role: 'admin' | 'editor'; organizationIds?: string[]; createdAt: string; updatedAt: string };
