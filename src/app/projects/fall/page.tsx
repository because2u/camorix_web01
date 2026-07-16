
import type { Metadata } from 'next';
import FallPageClient from './page.client';

export const metadata: Metadata = {
  title: '시니어 행동 분석 솔루션',
  description: '프라이버시 침해 없는 비접촉 엣지 AI 기술로 시니어의 낙상 및 이상 행동을 실시간 모니터링하고 데이터를 분석합니다.',
  openGraph: {
    title: '시니어 행동 분석 솔루션 | CAMORIX',
    description: '24시간 빈틈없는 돌봄과 자동화된 리포팅. 요양시설과 병원의 업무 효율을 높이는 스마트 행동 분석 시스템입니다.',
    url: 'https://camorix.com/projects/fall',
  },
};

export default function FallPage() {
  return <FallPageClient />;
}
