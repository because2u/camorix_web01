"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Camera, Mic, Activity, Fingerprint, CheckCircle2 } from 'lucide-react';

// === 정교하게 계산된 레이아웃 상수 ===
const VIEWBOX_WIDTH = 620;
const VIEWBOX_HEIGHT = 426;
const CORE_CENTER_Y = 213; // 전체 높이의 정확한 중앙

// 좌측 입력부 (간격 64px로 완벽한 대칭)
const INPUT_NODES = [
  { y: 117, icon: Camera, color: "text-[#4F6EF7]", shadow: "rgba(79,110,247,0.15)" },
  { y: 181, icon: Mic, color: "text-[#7C3AED]", shadow: "rgba(124,58,237,0.15)" },
  { y: 245, icon: Activity, color: "text-[#38BDF8]", shadow: "rgba(56,189,248,0.15)" },
  { y: 309, icon: Fingerprint, color: "text-[#10B981]", shadow: "rgba(16,185,129,0.15)" }
] as const;

// 우측 출력부 (간격 96px로 완벽한 대칭, 좌측 최상/최하단과 일치)
const OUTPUT_NODES = [
  { y: 117, accent: "chart" },
  { y: 213, accent: "status" },
  { y: 309, accent: "trend" }
] as const;

// X 좌표 (좌우 여백 40px 기준 대칭)
const INPUT_ICON_CENTER_X = 64;
const INPUT_FLOW_START_X = 88; // 64 + 24 (아이콘 반경)
const CORE_LEFT_X = 250;
const CORE_RIGHT_X = 370;
const OUTPUT_WIDGET_LEFT_X = 440; // 440 + 140(위젯 너비) = 580 (우측 여백 40px)

// 부드러운 S 곡선을 위한 베지어 제어점
const CURVE_CTRL_LEFT = 169; // (88 + 250) / 2
const CURVE_CTRL_RIGHT = 405; // (370 + 440) / 2

const xPercent = (x: number) => `${(x / VIEWBOX_WIDTH) * 100}%`;
const yPercent = (y: number) => `${(y / VIEWBOX_HEIGHT) * 100}%`;

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-white pt-28 sm:pt-32 lg:pt-24 pb-16 sm:pb-20">

      {/* Background */}
      <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,110,247,0.06) 0%, transparent 65%)' }} />
      <div className="absolute bottom-[-15%] right-[-10%] w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 65%)' }} />
      <div className="absolute inset-0 pointer-events-none opacity-[0.016]"
        style={{ backgroundImage: 'linear-gradient(#0A0F1E 1px, transparent 1px), linear-gradient(90deg, #0A0F1E 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

      <div className="container-constrained relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-14 xl:gap-20 pt-2 sm:pt-4 lg:pt-0">

          {/* === LEFT: Copy === */}
          <div className="flex-1 max-w-[540px] text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-[42px] sm:text-5xl md:text-6xl lg:text-[66px] font-extrabold tracking-[-0.04em] text-primary-900 leading-[1.07] mb-5 sm:mb-6"
            >
              오프라인 현장을<br />
              <span className="text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(135deg, #4F6EF7 0%, #7C3AED 100%)' }}>
                데이터 자산으로
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="text-[15px] sm:text-[17px] text-primary-500 leading-[1.75] sm:leading-[1.8] max-w-[460px] mx-auto lg:mx-0 font-normal px-3 sm:px-0"
            >
              캐모릭스가 영상, 음성, 행동 시그널을 멀티모달로 분석하여<br className="hidden xl:block" />
              오프라인 현장의 비정형 데이터를 의미 있는 지능 정보로 변환합니다.
            </motion.p>

            {/* Key value props */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-2.5 mt-7 sm:mt-8 items-center lg:items-start"
            >
              {[
                '실시간 멀티모달 AI 분석 엔진',
                '오프라인 영상, 음성, 텍스트 통합 처리',
                '즉시 활용 가능한 지능형 리포트 출력',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                  <span className="text-[14px] text-primary-600 font-medium">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* === RIGHT: Multimodal Illustration === */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 w-full max-w-[560px] sm:max-w-[620px] lg:max-w-[640px] relative px-2 sm:px-0"
          >
            {/* 앰비언트 글로우 */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] lg:w-[480px] lg:h-[480px] rounded-full bg-[radial-gradient(circle,_rgba(124,58,237,0.12)_0%,_rgba(56,189,248,0.08)_40%,_transparent_70%)] blur-[40px]" />
            </div>

            {/* 메인 컨테이너 (글래스모피즘) */}
            <div className="relative mx-auto w-full max-w-[620px] aspect-[1.08/1] sm:aspect-[4/3] md:aspect-[16/11] rounded-[24px] sm:rounded-[28px] lg:rounded-[32px] border border-white/80 bg-[linear-gradient(165deg,rgba(255,255,255,0.95)_0%,rgba(248,250,255,0.85)_50%,rgba(240,244,255,0.9)_100%)] shadow-[0_20px_48px_-12px_rgba(15,23,42,0.10),0_0_0_1px_rgba(255,255,255,0.4)_inset] sm:shadow-[0_24px_64px_-12px_rgba(15,23,42,0.12),0_0_0_1px_rgba(255,255,255,0.4)_inset] overflow-hidden backdrop-blur-xl">

              {/* 내부 장식용 하이라이트 */}
              <div className="absolute inset-x-10 top-0 h-32 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,1)_0%,transparent_70%)] opacity-80" />

              {/* --- 데이터 흐름선 SVG (완벽한 S 곡선) --- */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 620 426" fill="none">
                <defs>
                  {/* 입력 그라데이션 */}
                  <linearGradient id="flowIn0" x1={INPUT_FLOW_START_X} y1={INPUT_NODES[0].y} x2={CORE_LEFT_X} y2={CORE_CENTER_Y}><stop stopColor="#4F6EF7" stopOpacity="0.8" /><stop offset="1" stopColor="#7C3AED" stopOpacity="0.3" /></linearGradient>
                  <linearGradient id="flowIn1" x1={INPUT_FLOW_START_X} y1={INPUT_NODES[1].y} x2={CORE_LEFT_X} y2={CORE_CENTER_Y}><stop stopColor="#7C3AED" stopOpacity="0.8" /><stop offset="1" stopColor="#7C3AED" stopOpacity="0.3" /></linearGradient>
                  <linearGradient id="flowIn2" x1={INPUT_FLOW_START_X} y1={INPUT_NODES[2].y} x2={CORE_LEFT_X} y2={CORE_CENTER_Y}><stop stopColor="#38BDF8" stopOpacity="0.8" /><stop offset="1" stopColor="#7C3AED" stopOpacity="0.3" /></linearGradient>
                  <linearGradient id="flowIn3" x1={INPUT_FLOW_START_X} y1={INPUT_NODES[3].y} x2={CORE_LEFT_X} y2={CORE_CENTER_Y}><stop stopColor="#10B981" stopOpacity="0.8" /><stop offset="1" stopColor="#7C3AED" stopOpacity="0.3" /></linearGradient>

                  {/* 출력 그라데이션 */}
                  <linearGradient id="flowOut0" x1={CORE_RIGHT_X} y1={CORE_CENTER_Y} x2={OUTPUT_WIDGET_LEFT_X} y2={OUTPUT_NODES[0].y}><stop stopColor="#7C3AED" stopOpacity="0.6" /><stop offset="1" stopColor="#4F6EF7" stopOpacity="0.8" /></linearGradient>
                  <linearGradient id="flowOut1" x1={CORE_RIGHT_X} y1={CORE_CENTER_Y} x2={OUTPUT_WIDGET_LEFT_X} y2={OUTPUT_NODES[1].y}><stop stopColor="#7C3AED" stopOpacity="0.6" /><stop offset="1" stopColor="#38BDF8" stopOpacity="0.8" /></linearGradient>
                  <linearGradient id="flowOut2" x1={CORE_RIGHT_X} y1={CORE_CENTER_Y} x2={OUTPUT_WIDGET_LEFT_X} y2={OUTPUT_NODES[2].y}><stop stopColor="#7C3AED" stopOpacity="0.6" /><stop offset="1" stopColor="#F43F5E" stopOpacity="0.8" /></linearGradient>
                </defs>

                {/* 베이스 트랙 라인 (가이드 라인) */}
                {[
                  ...INPUT_NODES.map(({ y }) => `M ${INPUT_FLOW_START_X} ${y} C ${CURVE_CTRL_LEFT} ${y} ${CURVE_CTRL_LEFT} ${CORE_CENTER_Y} ${CORE_LEFT_X} ${CORE_CENTER_Y}`),
                  ...OUTPUT_NODES.map(({ y }) => `M ${CORE_RIGHT_X} ${CORE_CENTER_Y} C ${CURVE_CTRL_RIGHT} ${CORE_CENTER_Y} ${CURVE_CTRL_RIGHT} ${y} ${OUTPUT_WIDGET_LEFT_X} ${y}`),
                ].map((d, i) => (
                  <path key={`track-${i}`} d={d} stroke="rgba(124,58,237,0.12)" strokeWidth="2" strokeLinecap="round" />
                ))}

                {/* 연결부 소켓 앵커 (Dots) */}
                {INPUT_NODES.map(({ y, color }, i) => (
                  <circle key={`dot-in-${i}`} cx={INPUT_FLOW_START_X} cy={y} r="2.5" fill="currentColor" className={color} opacity="0.6" />
                ))}
                {OUTPUT_NODES.map(({ y }, i) => (
                  <circle key={`dot-out-${i}`} cx={OUTPUT_WIDGET_LEFT_X} cy={y} r="2.5" fill="#A78BFA" opacity="0.6" />
                ))}

                {/* 애니메이션 활성 데이터 패킷 (대시 라인) */}
                {[
                  ...INPUT_NODES.map(({ y }, i) => ({ d: `M ${INPUT_FLOW_START_X} ${y} C ${CURVE_CTRL_LEFT} ${y} ${CURVE_CTRL_LEFT} ${CORE_CENTER_Y} ${CORE_LEFT_X} ${CORE_CENTER_Y}`, stroke: `url(#flowIn${i})`, dur: 3.2 - i * 0.15 })),
                  ...OUTPUT_NODES.map(({ y }, i) => ({ d: `M ${CORE_RIGHT_X} ${CORE_CENTER_Y} C ${CURVE_CTRL_RIGHT} ${CORE_CENTER_Y} ${CURVE_CTRL_RIGHT} ${y} ${OUTPUT_WIDGET_LEFT_X} ${y}`, stroke: `url(#flowOut${i})`, dur: 2.8 + i * 0.2 })),
                ].map((path, idx) => (
                  <motion.path
                    key={`anim-${idx}`}
                    d={path.d}
                    stroke={path.stroke}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="6 14"
                    animate={{ strokeDashoffset: [0, -150] }}
                    transition={{ duration: path.dur, repeat: Infinity, ease: "linear" }}
                  />
                ))}
              </svg>

              {/* --- LEFT COLUMN: 가지런히 정렬된 입력 모달리티 --- */}
              {INPUT_NODES.map((item, i) => (
                <div
                  key={`left-icon-${i}`}
                  className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `clamp(${xPercent(54)}, ${xPercent(INPUT_ICON_CENTER_X)}, ${xPercent(INPUT_ICON_CENTER_X)})`, top: yPercent(item.y) }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.035, 1] }}
                    transition={{ duration: 4 + i * 0.3, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
                    className={`w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-[13px] sm:rounded-[14px] lg:rounded-[16px] bg-white border border-white backdrop-blur-md ${item.color} flex items-center justify-center`}
                    style={{ boxShadow: `0 10px 24px ${item.shadow}, inset 0 2px 4px rgba(255,255,255,0.6)` }}
                  >
                    <item.icon className="w-4 h-4 sm:w-[22px] sm:h-[22px] lg:w-6 lg:h-6" strokeWidth={1.75} />
                  </motion.div>
                </div>
              ))}

              {/* --- CENTER: 핵심 지능형 뇌(Brain) 코어 엔진 --- */}
              <motion.div
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute z-20 left-[48%] sm:left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              >
                {/* 코어 글로우 1 */}
                <div className="absolute w-[132px] h-[132px] sm:w-[170px] sm:h-[170px] lg:w-[180px] lg:h-[180px] rounded-full border border-[#7C3AED]/20 bg-[radial-gradient(circle,_rgba(124,58,237,0.08)_0%,_transparent_70%)] animate-[spin_12s_linear_infinite]" />
                {/* 코어 글로우 2 */}
                <div className="absolute w-[106px] h-[106px] sm:w-[132px] sm:h-[132px] lg:w-[140px] lg:h-[140px] rounded-full border border-[#38BDF8]/20 bg-[radial-gradient(circle,_rgba(56,189,248,0.08)_0%,_transparent_70%)] animate-[spin_8s_linear_infinite_reverse]" />

                {/* 뇌 모양 본체 */}
                <div className="relative w-[72px] h-[72px] sm:w-[92px] sm:h-[92px] lg:w-[100px] lg:h-[100px] rounded-full border border-white bg-white/40 backdrop-blur-2xl shadow-[0_16px_40px_rgba(124,58,237,0.15),inset_0_0_20px_rgba(255,255,255,1)] flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#7C3AED]/10 to-[#38BDF8]/10" />
                  <div className="relative z-10 w-8 h-8 sm:w-11 sm:h-11 lg:w-12 lg:h-12 drop-shadow-[0_0_12px_rgba(124,58,237,0.35)]">
                    <Image
                      src="/logo_symbol_new.png"
                      alt="Camorix symbol"
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </motion.div>

              {/* --- RIGHT COLUMN: 분석 출력 위젯 --- */}

              {/* 위젯 1: 막대형 데이터 차트 */}
              <div
                className="absolute w-[96px] h-[56px] sm:w-[126px] sm:h-[72px] lg:w-[140px] lg:h-[80px] rounded-[14px] sm:rounded-[16px] lg:rounded-[18px] border border-white bg-white/80 backdrop-blur-md shadow-[0_14px_30px_rgba(15,23,42,0.05)] p-2 sm:p-3"
                style={{ left: `clamp(${xPercent(418)}, ${xPercent(OUTPUT_WIDGET_LEFT_X)}, ${xPercent(OUTPUT_WIDGET_LEFT_X)})`, top: yPercent(OUTPUT_NODES[0].y), transform: 'translateY(-50%)' }}
              >
                <div className="w-[40%] h-1.5 rounded-full bg-slate-200 mb-2 sm:mb-3" />
                <div className="flex items-end justify-between w-full h-[60%] px-1">
                  <div className="h-[40%] w-[16%] rounded-sm bg-[#38BDF8]/60" />
                  <div className="h-[70%] w-[16%] rounded-sm bg-[#4F6EF7]/80" />
                  <div className="h-[30%] w-[16%] rounded-sm bg-[#7C3AED]/40" />
                  <div className="h-[100%] w-[16%] rounded-sm bg-[#7C3AED]" />
                  <div className="h-[60%] w-[16%] rounded-sm bg-[#4F6EF7]" />
                </div>
              </div>

              {/* 위젯 2: 상태 라인 바 */}
              <div
                className="absolute w-[96px] h-[56px] sm:w-[126px] sm:h-[72px] lg:w-[140px] lg:h-[80px] rounded-[14px] sm:rounded-[16px] lg:rounded-[18px] border border-white bg-white/80 backdrop-blur-md shadow-[0_14px_30px_rgba(15,23,42,0.05)] p-2 sm:p-3 lg:p-3.5 flex flex-col justify-center gap-1.5 sm:gap-3"
                style={{ left: `clamp(${xPercent(418)}, ${xPercent(OUTPUT_WIDGET_LEFT_X)}, ${xPercent(OUTPUT_WIDGET_LEFT_X)})`, top: yPercent(OUTPUT_NODES[1].y), transform: 'translateY(-50%)' }}
              >
                <div className="flex gap-2">
                  <div className="w-4 h-4 sm:w-6 sm:h-6 lg:w-7 lg:h-7 rounded-md sm:rounded-lg bg-indigo-50 border border-indigo-100" />
                  <div className="flex flex-col gap-1.5 flex-1 justify-center">
                    <div className="w-[80%] h-1.5 rounded-full bg-slate-200" />
                    <div className="w-[50%] h-1.5 rounded-full bg-slate-100" />
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-[linear-gradient(90deg,#7C3AED_0%,#38BDF8_100%)] shadow-sm" />
              </div>

              {/* 위젯 3: 트렌드 라인 차트 */}
              <div
                className="absolute w-[96px] h-[56px] sm:w-[126px] sm:h-[72px] lg:w-[140px] lg:h-[80px] rounded-[14px] sm:rounded-[16px] lg:rounded-[18px] border border-white bg-white/80 backdrop-blur-md shadow-[0_14px_30px_rgba(15,23,42,0.05)] p-2 sm:p-3 relative overflow-hidden"
                style={{ left: `clamp(${xPercent(418)}, ${xPercent(OUTPUT_WIDGET_LEFT_X)}, ${xPercent(OUTPUT_WIDGET_LEFT_X)})`, top: yPercent(OUTPUT_NODES[2].y), transform: 'translateY(-50%)' }}
              >
                <div className="absolute inset-3 border border-slate-100/60 rounded-xl" />

                {/* 꺾은선 SVG */}
                <svg className="absolute inset-0 w-full h-full" viewBox="0 0 140 80" preserveAspectRatio="none">
                  <path d="M 20 45 Q 45 60 70 40 T 120 30" fill="none" stroke="url(#trendGrad)" strokeWidth="2" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="trendGrad" x1="0" y1="0" x2="140" y2="0">
                      <stop offset="0%" stopColor="#10B981" />
                      <stop offset="50%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#F43F5E" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* 데이터 포인트 */}
                <div className="absolute left-[30px] top-[48px] w-2.5 h-2.5 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.5)] -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute left-[70px] top-[40px] w-2.5 h-2.5 rounded-full bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.5)] -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute left-[110px] top-[32px] w-2.5 h-2.5 rounded-full bg-[#F43F5E] shadow-[0_0_8px_rgba(244,63,94,0.5)] -translate-x-1/2 -translate-y-1/2" />
              </div>

            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
