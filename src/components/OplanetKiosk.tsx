"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import Image from 'next/image';

const OplanetKiosk: React.FC = () => {
  return (
    <section id="oplanet-kiosk" className="py-24 bg-[#f5f5f7] border-b border-gray-200 overflow-hidden">
      <div className="container-constrained">
        {/* Centered Apple-style Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-primary-900 leading-tight mb-6">
            오!행성 대학교 행사 키오스크
          </h2>
          <p className="text-lg md:text-xl text-primary-600 leading-relaxed mb-8 max-w-2xl mx-auto font-normal">
            대학교 축제, 동아리 박람회, 팝업 행사 등 학내 다양한 오프라인 이벤트를 위한 <br className="hidden md:block" />
            실시간 다중 모달 지능형 키오스크 플랫폼입니다.
          </p>
          <div className="flex justify-center gap-4">
            <button
              disabled
              className="inline-flex items-center justify-center px-6 py-3 bg-gray-200 text-gray-400 font-medium rounded-full text-base cursor-not-allowed select-none"
            >
              오!행성 솔루션 자세히 보기 (준비 중)
            </button>
          </div>
        </div>

        {/* Main Product Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left side: Premium Minimalist Series Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 bg-white rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 blur-[40px] pointer-events-none" />
              <div className="flex items-center gap-2.5 mb-4">
                <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-md font-mono">SERIES 01</span>
                <h3 className="text-lg font-bold text-primary-900">오운세 (OUNSE)</h3>
              </div>
              <p className="text-primary-600 text-sm leading-relaxed mb-6">
                대학 축제 및 캠퍼스 이벤트 공간에서 학생들에게 개인 맞춤형 AI 아바타 캐릭터 일러스트와 운세 카드를 즉석에서 생성 및 인쇄해 주는 첫 번째 테마 콘텐츠입니다.
              </p>

              {/* Feature Highlights */}
              <div className="space-y-3.5 border-t border-gray-100 pt-5">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  <span className="text-xs font-semibold text-primary-800">대학교 축제 및 이벤트 특화 콘텐츠 테마</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  <span className="text-xs font-semibold text-primary-800">실시간 AI 아바타 및 일러스트 즉시 생성</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  <span className="text-xs font-semibold text-primary-800">모바일 연동 및 고유 학번/기념 카드로 커스텀 인쇄</span>
                </div>
              </div>

              <div className="mt-6 flex">
                <a href="https://landing.ounse.co.kr/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-xs font-semibold text-[#0066cc] hover:underline">
                  오운세 홈페이지 방문 <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </div>
          </div>

          {/* Right side: Cozy Premium Kiosk & Overlapping Vertical Cards (landing.ounse.co.kr inspired) */}
          <div className="lg:col-span-7 relative flex justify-center items-center py-8">
            {/* Soft Warm/Purple Ambient Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 via-purple-500/5 to-transparent blur-3xl rounded-full scale-90 opacity-70 pointer-events-none" />

            {/* Cozy, Minimalist Cream-White Premium Kiosk Chassis (Warm Wood & Matte Glass inspired) */}
            <div className="relative w-full max-w-[340px] aspect-[9/16] bg-[#fbfbf9] rounded-[40px] border-[6px] border-[#e6e4e0] shadow-2xl overflow-hidden flex flex-col p-4 z-10">

              {/* Inner Screen Bezel */}
              <div className="flex-grow flex flex-col justify-between items-center bg-[#faf9f6] rounded-[28px] border border-[#ebe9e5] p-6 overflow-hidden relative shadow-inner">

                {/* Starry/Aesthetic Soft Subtle Grid Back */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.03)_0%,_transparent_60%)] pointer-events-none" />

                {/* Screen Top Info - Microscopic status indicator dot */}
                <div className="flex items-center gap-1.5 pt-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse" />
                  <span className="text-[8px] font-bold tracking-widest text-primary-400 font-mono">READY</span>
                </div>

                {/* Customizable Vertical Card Frame with a Question Mark - Made even larger */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-44 aspect-[1/1.58] bg-[#f5f4ef] rounded-xl border border-[#e2e0d9] flex flex-col items-center justify-center relative overflow-hidden shadow-md"
                >
                  <div className="absolute inset-1.5 border border-indigo-500/5 rounded flex items-center justify-center pointer-events-none">
                    <Sparkles className="w-5 h-5 text-indigo-500/5" />
                  </div>
                  <span className="text-5xl font-extralight text-primary-300 font-mono">?</span>
                </motion.div>

                {/* Clean Bottom Instruction Block - Replaced with sleek minimal bar indicator */}
                <div className="w-full flex flex-col items-center pb-1">
                  <div className="w-20 h-1 bg-primary-200/80 rounded-full animate-pulse" />
                </div>
              </div>

              {/* Luxury Premium Wood / Aluminum Card Dispenser Slot */}
              <div className="mt-4 shrink-0 flex flex-col items-center pb-1">
                <div className="w-2/3 h-2 bg-[#d7d5cf] rounded-full border-t border-[#c6c4be] relative overflow-hidden shadow-inner">
                  {/* Subtle warm glow inside slot */}
                  <div className="absolute inset-0 bg-[#eab308]/20 blur-[1px]" />
                </div>
              </div>
            </div>

            {/* Physical Overlapping PORTRAIT Cards with Apple soft shadow */}

            {/* 1. Ounse Card (Series 01 - Vertical) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -6, x: 20, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -10, x: -10, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ boxShadow: 'rgba(0, 0, 0, 0.18) 0px 20px 40px' }}
              className="absolute right-12 md:right-16 -bottom-6 w-36 md:w-44 aspect-[1/1.58] rounded-[12px] overflow-hidden bg-white border border-gray-200 z-20 cursor-pointer hover:scale-105 hover:z-30 transition-all"
            >
              <Image
                src="/card.png"
                alt="Printed Oplanet Card"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* 2. MindTalk Card (Series 02 - Vertical) - Replaced with high fidelity card2.png */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 6, x: 40, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 8, x: 20, y: -20 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{ boxShadow: 'rgba(0, 0, 0, 0.18) 0px 20px 40px' }}
              className="absolute right-4 md:right-8 top-12 w-36 md:w-44 aspect-[1/1.58] rounded-[12px] overflow-hidden bg-white border border-gray-200 z-20 cursor-pointer hover:scale-105 hover:z-30 transition-all"
            >
              <Image
                src="/card2.png"
                alt="Printed Mindtalk Card"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default OplanetKiosk;
