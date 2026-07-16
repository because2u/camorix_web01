"use client";

import React from 'react';
import { BrainCircuit, Activity, FileText } from 'lucide-react';
import { DemoExperience } from '@/components/demo/DemoExperience';
import { useDemoFlow } from '@/hooks/useDemoFlow';

const Mindtalk: React.FC = () => {
  const flow = useDemoFlow();

  // Core features list
  const features = [
    {
      icon: <Activity className="w-5 h-5 text-indigo-600" />,
      title: "다중 모달 생체 신호 처리",
      desc: "비접촉 카메라 및 마이크를 통하여 사용자의 음성 주파수 변화, 미세 표정 근육의 움직임, 답변 텍스트를 실시간 동기화하여 고차원 맥락을 입체 분석합니다."
    },
    {
      icon: <BrainCircuit className="w-5 h-5 text-indigo-600" />,
      title: "안면 행동 분석 및 감정선 탐지",
      desc: "안면 움직임 부호화 시스템을 기반으로 미세 표정 변화를 감지하여 불안감, 무기력감 등 심리 지표를 정량 점수로 가시화합니다."
    },
    {
      icon: <FileText className="w-5 h-5 text-indigo-600" />,
      title: "검색 증강 생성 기반 임상 가이드 준수",
      desc: "전문 의학 서적 및 상담 지식 베이스를 활용하는 통제된 검색 증강 생성 인터뷰 제어로, 환각 없이 안전하고 정교한 문진을 진행합니다."
    }
  ];

  return (
    <section id="mindtalk" className="py-24 bg-[#f0f4f8] text-slate-800 overflow-hidden border-t border-slate-200/80">
      <div className="container-constrained">

        {/* Centered Apple-style Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight mb-6">
            마인드톡 (MindTalk)
          </h2>
          <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto font-normal">
            인공지능 스마트 문진 및 대화형 인터뷰를 결합하여 <br className="hidden md:block" />
            상담 전 핵심 심리 리스크를 추출하고 정량적 인사이트 리포트를 제공합니다.
          </p>
          <div className="flex justify-center gap-4">
            <button
              disabled
              className="inline-flex items-center justify-center px-6 py-3 bg-slate-200 text-slate-400 border border-slate-300/60 font-medium rounded-full text-base cursor-not-allowed select-none"
            >
              마인드톡 서비스 체험하기 (준비 중)
            </button>
          </div>
        </div>

        {/* Showcase Grid */}
        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center min-h-[560px]">
            {/* Left Column: Premium Light Stacks */}
            <div className="lg:col-span-5 space-y-8">
              {features.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 bg-white border border-slate-200/60 rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Interactive Demo Experience */}
            <div className="lg:col-span-7 relative flex justify-center items-center py-8 z-10 w-full">
              {/* Soft background light sphere to lift the mobile frame */}
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-transparent blur-3xl rounded-full scale-90 opacity-40 pointer-events-none" />

              <div className="kiosk-theme w-full flex justify-center">
                <DemoExperience flow={flow} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mindtalk;
