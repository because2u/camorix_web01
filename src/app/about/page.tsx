
import type { Metadata } from 'next';
import AboutPageClient from './page.client';

export const metadata: Metadata = {
  title: '회사 소개',
  description: 'CAMORIX는 독자적인 엣지 AI 기술로 산업 현장과 일상의 안전을 혁신하는 인공지능 영상처리 전문 기업입니다.',
  openGraph: {
    title: 'CAMORIX 회사 소개 | 인공지능 영상처리 솔루션',
    description: '디지털 기술로 안전한 내일을 만듭니다. 기술적 정밀함과 인간 중심의 가치를 실현하는 CAMORIX를 만나보세요.',
    url: 'https://camorix.com/about',
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
