"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Network, ShieldCheck, Zap, Database, Globe, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function TechnologyPage() {
  return (
    <div className="min-h-screen bg-canvas pt-[80px]">
      {/* Hero Section */}
      <section className="relative pt-[80px] pb-[120px] overflow-hidden edge-light">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,rgba(94,106,210,0.15),transparent_50%)]" />
        <div className="container-constrained relative z-10 text-center max-w-[900px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-primary font-medium tracking-widest text-[13px] uppercase block mb-[24px] font-mono">Core Technology</span>
            <h1 className="text-[48px] md:text-[64px] font-semibold text-ink leading-[1.1] tracking-[-1.5px] mb-[32px]">
              초거대 AI 시대를 대비하는 <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#828fff] to-[#5e6ad2]">초저지연 분산 아키텍처</span>
            </h1>
            <p className="text-[18px] md:text-[20px] text-ink-muted leading-[1.6] mb-[48px] text-balance mx-auto">
              초당 수천 건의 다중 멀티모달 데이터를 엣지-클라우드 간 완벽한 동기화로 처리하며, 
              군사 및 금융 수준의 강력한 데이터 보안(Privacy Protection)을 결합하여 
              가장 안전하고 지능화된 공간 AI 인프라를 구축합니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-[16px] justify-center items-center">
              <a href="/tech-whitepaper.pdf" className="btn-primary px-8 py-4 text-[15px] font-semibold flex items-center gap-2">
                기술백서 전체 다운로드 <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/#contact" className="btn-outline px-8 py-4 text-[15px] font-semibold">
                기술 제휴 문의
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Grid Features */}
      <section className="section-padding bg-surface-1 border-y border-hairline relative">
        <div className="container-constrained">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="rc-card bg-surface-2 border-hairline-strong hover:border-primary/50 transition-all duration-300 group edge-light"
              >
                <div className="w-[48px] h-[48px] rounded-xl bg-canvas border border-hairline flex items-center justify-center text-primary mb-[24px] group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(94,106,210,0.1)]">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-[20px] font-semibold text-ink mb-[16px] tracking-[-0.5px]">{feature.title}</h3>
                <p className="text-ink-muted text-[15px] leading-[1.6]">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Dive Section */}
      <section className="section-padding bg-canvas relative">
        <div className="container-constrained">
          <div className="flex flex-col lg:flex-row gap-[64px] items-center">
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-[32px] md:text-[40px] font-semibold text-ink mb-[24px] tracking-[-1px] leading-[1.2]">
                  물리적 한계를 뛰어넘는 <br /> 
                  <span className="text-primary">하이브리드 엣지 프로세싱</span>
                </h2>
                <p className="text-ink-muted text-[16px] leading-[1.7] mb-[24px]">
                  고화질 영상과 다중 채널 음성 데이터는 클라우드로 전송되는 즉시 막대한 네트워크 비용과 지연 시간(Latency)을 발생시킵니다. 카모릭스의 하이브리드 엣지 기술은 현장의 디바이스에서 실시간으로 인지 및 메타데이터 변환을 완료합니다.
                </p>
                <ul className="space-y-[16px]">
                  {['0.1초 미만의 초저지연 이상 상황 감지', '클라우드 의존도를 90% 이상 낮춘 비용 최적화', '네트워크 단절 상황에서도 100% 정상 작동하는 무결성'].map((item, i) => (
                    <li key={i} className="flex items-center gap-[12px] text-ink-muted">
                      <div className="w-[6px] h-[6px] rounded-full bg-primary" />
                      <span className="text-[15px]">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="aspect-[4/3] rounded-2xl border border-hairline bg-surface-1 edge-light relative overflow-hidden flex items-center justify-center shadow-2xl p-8">
                 <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(94,106,210,0.05)_50%,transparent_75%)] bg-[length:250%_250%] animate-shimmer" />
                 {/* Abstract Technology Visual */}
                 <div className="relative z-10 w-full h-full border border-hairline-strong rounded-xl bg-canvas shadow-inner flex flex-col items-center justify-center p-8 gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center text-primary shadow-[0_0_20px_rgba(94,106,210,0.2)]">
                        <Cpu className="w-8 h-8" />
                      </div>
                      <div className="h-1 w-24 bg-gradient-to-r from-primary/50 to-primary/10 rounded-full overflow-hidden relative">
                         <div className="absolute top-0 bottom-0 left-0 bg-primary w-1/3 animate-pulse" />
                      </div>
                      <div className="w-16 h-16 rounded-full border border-hairline-strong flex items-center justify-center text-ink-muted bg-surface-2">
                        <Network className="w-8 h-8" />
                      </div>
                    </div>
                    <div className="text-center mt-4">
                      <p className="text-[13px] font-mono text-primary uppercase tracking-widest mb-1">Processing Pipeline</p>
                      <p className="text-[12px] text-ink-subtle">Real-time edge computing &lt; 3.0s latency</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    icon: Zap,
    title: "초저지연 인퍼런스 엔진",
    desc: "자체 최적화된 경량 딥러닝 모델(Lightweight LLM & Vision)을 통해, 리소스가 제한된 엣지 환경에서도 기존 대비 300% 향상된 속도로 추론합니다."
  },
  {
    icon: ShieldCheck,
    title: "보안 우선 B2G 규격 호환",
    desc: "영상/음성 원본을 저장하지 않는 즉시 마스킹 프로세스와 군사급 암호화 통신(AES-256)을 적용해 금융권 및 정부 공공기관 보안 심사를 충족합니다."
  },
  {
    icon: Database,
    title: "시계열 빅데이터 분석",
    desc: "현장에서 수집된 메타데이터를 클라우드 데이터 웨어하우스에 실시간 연동, 다차원 트렌드 분석과 예방적 유지보수 인사이트를 도출합니다."
  },
  {
    icon: Network,
    title: "플러그 앤 플레이 아키텍처",
    desc: "기존에 설치된 CCTV나 마이크 인프라의 전면 교체 없이도, 모듈형 엣지 노드 추가만으로 최신 AI 시스템을 즉시 도입할 수 있습니다."
  },
  {
    icon: Globe,
    title: "무중단 글로벌 핫스왑",
    desc: "물리적인 현장 방문 없이 수천 대의 키오스크 및 엣지 노드의 AI 모델과 테마를 원격으로 일괄 배포하고 즉각 롤백할 수 있습니다."
  },
  {
    icon: Cpu,
    title: "하드웨어 가속 최적화",
    desc: "NPU, GPU 및 다양한 SoC 아키텍처 환경을 완벽하게 지원하는 동적 할당 기술로 전력 소모를 50% 이상 절감하면서도 성능을 극대화합니다."
  }
];
