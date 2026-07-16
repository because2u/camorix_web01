"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const solutions = [
  {
    icon: BrainCircuit,
    category: "University Event Kiosk",
    title: "오!행성 대학교 행사 키오스크",
    slug: "oplanet",
    desc: "대학 축제, 동아리 박람회 등 학내 이벤트를 위한 AI 콘텐츠 키오스크 플랫폼입니다.\n이벤트 성격에 맞는 AI 테마를 쉽게 탑재하고 커스텀 포토 카드를 현장에서 즉시 출력합니다.",
    features: ["학내 이벤트 특화 테마", "실시간 AI 아바타 생성", "포토 카드 즉시 출력"]
  },
  {
    icon: BrainCircuit,
    category: "AI Content for Campus",
    title: "오운세 (Ounse)",
    slug: "jeondal",
    desc: "오!행성 플랫폼의 첫 번째 대학 축제 콘텐츠 브랜드입니다.\nAI 기술로 나만의 캐릭터 일러스트와 맞춤형 운세 카드를 남기는 특별한 캠퍼스 경험을 제공합니다.",
    features: ["AI 타로 운세 분석", "실시간 캐릭터 일러스트", "커스텀 카드 출력"]
  }
];

const Solutions: React.FC = () => {
  return (
    <section id="solutions" className="section-padding bg-gray-50">
      <div className="container-constrained">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-accent font-semibold tracking-wider text-sm uppercase block mb-3">AI Content</span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-6">
            AI 콘텐츠
          </h2>
          <p className="text-lg text-primary-600">
            캐모릭스의 생성형 AI 기술은<br className="md:hidden" /> 일상에 즐거움과 새로운 경험을 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((sol, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-primary-100 hover:border-accent/30 hover:shadow-premium transition-all duration-300 group flex flex-col h-full"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="text-sm font-medium text-accent mb-2 block">{sol.category}</span>
                  {sol.slug ? (
                    <Link href={`/products/${sol.slug}`}>
                      <h3 className="text-2xl font-bold text-primary-900 group-hover:text-accent transition-colors cursor-pointer">{sol.title}</h3>
                    </Link>
                  ) : (
                    <h3 className="text-2xl font-bold text-primary-900 cursor-default">{sol.title}</h3>
                  )}
                </div>
                <div className="w-12 h-12 rounded-lg bg-primary-50 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors duration-300 shrink-0">
                  <sol.icon className="w-6 h-6" />
                </div>
              </div>

              {/* Description */}
              <p className="text-primary-600 mb-8 leading-relaxed flex-grow whitespace-pre-line">
                {sol.desc}
              </p>

              {/* Visual Placeholder */}
              <div className="w-full aspect-video bg-gray-100 rounded-lg flex items-center justify-center mb-8 border border-primary-100 overflow-hidden relative group-hover:border-accent/20 transition-colors">
                {sol.slug === 'oplanet' ? (
                  <div className="relative w-full h-full bg-white flex items-center justify-center p-4 group-hover:scale-110 transition-transform duration-500">
                    <svg viewBox="0 0 200 300" className="w-24 h-32 drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="60" y="40" width="80" height="200" rx="10" fill="#0F172A" />
                      <rect x="68" y="52" width="64" height="130" rx="2" fill="#1E293B" />
                      <path d="M100 80L103 87H110L104 91L106 98L100 94L94 98L96 91L90 87H97L100 80Z" fill="#6366F1" />
                      <rect x="50" y="240" width="100" height="6" rx="3" fill="#1E293B" />
                    </svg>
                  </div>
                ) : sol.slug === 'jeondal' ? (
                  <div className="relative w-full h-full bg-white flex items-center justify-center p-6">
                    <Image src="/ounse-character.png" alt="Ounse Character" fill className="object-contain p-4" />
                  </div>
                ) : sol.slug === 'nrc' ? (
                  <Image src="/NRC.png" alt="NRC Solution" fill className="object-cover" />
                ) : sol.slug === 'premind' ? (
                  <Image src="/premind.PNG" alt="PREMIND Platform" fill className="object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-primary-400/50 text-sm font-medium flex-col gap-2 bg-gray-50">
                    <BrainCircuit className="w-8 h-8 opacity-50" />
                    <span>Coming Soon</span>
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="border-t border-primary-50 pt-6 mt-auto">
                <ul className="flex flex-wrap gap-4 mb-6">
                  {sol.features.map((feat, fIdx) => (
                    <li key={fIdx} className="text-sm font-medium text-primary-500 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-300" />
                      {feat}
                    </li>
                  ))}
                </ul>
                {sol.slug ? (
                  <Link
                    href={`/products/${sol.slug}`}
                    className="flex justify-center items-center w-full py-3 rounded-lg border border-primary-200 text-primary-700 font-semibold hover:bg-primary-50 hover:border-accent hover:text-accent transition-all"
                  >
                    자세히 보기 &rarr;
                  </Link>
                ) : (
                  <button
                    disabled
                    className="flex justify-center items-center w-full py-3 rounded-lg border border-primary-100 text-primary-300 font-semibold cursor-not-allowed bg-gray-50"
                  >
                    준비중
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solutions;

