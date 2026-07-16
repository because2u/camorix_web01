
import type { Metadata } from 'next';
import RoadPageClient from './page.client';

export const metadata: Metadata = {
  title: '도로 위험물 감지 및 분석 솔루션',
  description: '차량 장착형 AI로 포트홀/크랙 등 위험물을 실시간 탐지하고, 도로 영역 분석 및 개인정보 비식별화를 제공하는 안전 솔루션입니다.',
  openGraph: {
    title: '도로 위험물 감지 및 분석 솔루션 | CAMORIX',
    description: '크랙/포트홀 실시간 탐지, 도로 영역 구분, 차량/보행자 비식별화 마스킹. 안전한 도로 관리를 위한 AI 분석.',
    url: 'https://camorix.com/projects/road',
  },
};

export default function RoadPage() {
  return <RoadPageClient />;
}
