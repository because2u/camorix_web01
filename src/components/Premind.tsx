"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BrainCircuit, Mic, MonitorPlay } from 'lucide-react';
import Image from 'next/image';

const Premind: React.FC = () => {
  return (
    <section id="premind" className="py-24 bg-[#1d1d1f] text-white overflow-hidden">
      <div className="container-constrained">
        {/* Centered Apple-style Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mb-6">
            프리마인드 (PREMIND)
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 max-w-2xl mx-auto">
            영상, 음성, 교안 데이터를 지능형으로 융합 분석하여 <br className="hidden md:block" />
            강의 및 발표 현장을 체계적인 학습 자산으로 전환하는 통합 에듀테크 플랫폼입니다.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="https://www.premind.co.kr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#FD6905] text-white font-medium rounded-full text-base hover:scale-95 transition-transform shadow-md"
            >
              프리마인드 서비스 방문하기 <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Premium Dark Stacks */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[#FD6905] shrink-0 shadow-sm">
                <BrainCircuit className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">강의 및 발표 자료 시맨틱 분석</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  교안(PPT/PDF) 장표의 키워드와 강의/발표 내 발화의 싱크를 탐색하고, 교육 및 발표 내용의 핵심 주제와 흐름을 시맨틱하게 구조화합니다.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[#FD6905] shrink-0 shadow-sm">
                <Mic className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">발표 및 강의 피드백 음성 처리</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  발표자와 강사의 발화를 정밀 분석하여, 발표력 향상을 위한 음조 변화, 휴지기 피드백 및 자동 요약 타임라인을 제공합니다.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[#FD6905] shrink-0 shadow-sm">
                <MonitorPlay className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-2">학습 몰입도 및 발표 자세 분석</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  비접촉 시선 분석과 발표자의 제스처 모니터링을 바탕으로 학습 집중 상황 및 발표 태도를 다각도로 진단하여 리포트합니다.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Pristine SaaS Browser Mockup with premium drop shadow */}
          <div className="lg:col-span-7 relative flex justify-center items-center py-8">
            {/* Soft background light sphere to lift the browser frame */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#FD6905]/10 to-transparent blur-3xl rounded-full scale-90 opacity-40 pointer-events-none" />

            {/* High-Fidelity OS Browser Window Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ boxShadow: 'rgba(0, 0, 0, 0.4) 0px 30px 90px' }}
              className="relative w-full max-w-2xl bg-[#2d2d30] rounded-xl border border-white/10 overflow-hidden z-10 aspect-[16/10]"
            >
              {/* Browser Header Chrome */}
              <div className="h-9 bg-[#212124] border-b border-white/5 flex items-center px-4 gap-2 justify-between">
                <div className="flex gap-1.5 shrink-0">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div className="h-5 w-3/5 bg-white/5 rounded-md text-[9px] font-mono text-gray-500 flex items-center justify-center select-none truncate">
                  https://www.premind.co.kr/dashboard
                </div>
                <div className="w-10"></div> {/* Spacer to center URL */}
              </div>

              {/* Actual high-fidelity Premind screenshot from public/dashboard.png */}
              <div className="relative w-full h-full bg-[#111] overflow-hidden">
                <Image
                  src="/dashboard.png"
                  alt="PREMIND Lecture Analytics Dashboard"
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Premind;
