
import type { Metadata } from 'next';
import NRCPageClient from './page.client';

export const metadata: Metadata = {
  title: '시설물 표면 손상 및 계측 분석 솔루션',
  description: '페인트 손상 면적 측정 및 검침기 숫자 자동 인식을 통해 시설물 사후 관리와 유지보수를 효율화하는 AI 솔루션입니다.',
  openGraph: {
    title: '시설물 표면 손상 및 계측 분석 솔루션 | CAMORIX',
    description: '페인트 벗겨짐 면적 정밀 측정, 아날로그 검침기 자동 인식. 유지보수 관리 효율화를 위한 모니터링 소프트웨어.',
    url: 'https://camorix.com/projects/tgst',
  },
};

export default function TGSTPage() {
  return <NRCPageClient />;
}
