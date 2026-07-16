"use client";

import React from 'react';
import { Server, Lock, Zap } from 'lucide-react';

const Technology: React.FC = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-constrained">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <div className="lg:w-1/3">
            <span className="text-accent font-semibold tracking-wider text-sm uppercase block mb-3">핵심 기술</span>
            <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-6 leading-tight">
              강력한 성능, <br />
              가벼운 운영
            </h2>
            <p className="text-primary-600 text-lg leading-relaxed mb-8">
              고성능 AI 모델을 경량화하여 엣지 디바이스에서도 실시간 추론이 가능합니다.
              서버 구축 비용을 절감하고, 네트워크 장애 시에도 끊김 없는 보안을 제공합니다.
            </p>
            <div className="flex gap-4">
              <a href="/technology" className="text-accent font-bold hover:underline">기술백서 다운로드 &rarr;</a>
            </div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded bg-primary-900 text-white flex items-center justify-center mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-primary-900">On-Device Edge AI</h3>
              <p className="text-primary-500 leading-relaxed">
                클라우드 전송 없이 카메라 내부에서 즉시 데이터를 분석하여 지연 시간을 최소화합니다.
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-10 h-10 rounded bg-primary-900 text-white flex items-center justify-center mb-4">
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-primary-900">Privacy Protection</h3>
              <p className="text-primary-500 leading-relaxed">
                영상 원본을 저장하지 않고 메타데이터만 추출하거나, 마스킹 처리하여 개인정보를 강력하게 보호합니다.
              </p>
            </div>

            <div className="space-y-4">
              <div className="w-10 h-10 rounded bg-primary-900 text-white flex items-center justify-center mb-4">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-primary-900">Hybrid Architecture</h3>
              <p className="text-primary-500 leading-relaxed">
                기존 CCTV 인프라와 호환되는 유연한 구성으로, 도입 비용 부담 없이 최신 AI 기능을 적용할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;

