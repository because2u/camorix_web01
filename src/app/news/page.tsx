
import type { Metadata } from 'next';
import NewsPageClient from './page.client';

export const metadata: Metadata = {
    title: '뉴스 & 미디어',
    description: 'CAMORIX의 혁신적인 기술 성과와 주요 언론 보도, 그리고 산업 안전 트렌드를 신속하게 전해드립니다.',
    openGraph: {
        title: '뉴스 & 미디어 | CAMORIX',
        description: 'CAMORIX가 만들어가는 안전한 세상. 우리의 도전과 성장의 기록을 확인하세요.',
        url: 'https://camorix.com/news',
    },
};

export default function NewsPage() {
    return <NewsPageClient />;
}
