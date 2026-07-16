"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Rocket, Star, Medal, Building, GraduationCap, Handshake } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface TimelineEvent {
  year: string;
  month: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  highlight?: boolean;
}

const History: React.FC = () => {
  const roadmap: TimelineEvent[] = [
    {
      year: '2026',
      month: '07',
      title: '수도강원권 IP·IR 네트워킹데이 우수상',
      subtitle: '지식재산센터',
      icon: Trophy,
      highlight: true
    },
    {
      year: '2026',
      month: '04',
      title: '창업중심대학 지원사업 선정',
      subtitle: '중소벤처기업부',
      icon: GraduationCap,
      highlight: true
    },
    {
      year: '2026',
      month: '04',
      title: '한림대학교 전주기 지원사업 선정',
      subtitle: '한림대학교',
      icon: Medal,
      highlight: true
    },
    {
      year: '2026',
      month: '02',
      title: '한림대 에듀테크 사업 체결',
      subtitle: '한림대학교',
      icon: Handshake,
      highlight: true
    },
    {
      year: '2026',
      month: '01',
      title: '법인 설립',
      subtitle: '(주)캐모릭스',
      icon: Building,
      highlight: true
    },
    {
      year: '2025',
      month: '12',
      title: '하나 소셜 벤처 유니버시티 최종 우수팀 장려상',
      subtitle: '하나금융그룹',
      icon: Star
    },
    {
      year: '2025',
      month: '11',
      title: '한림대학교 미니전주기 지원사업 선정',
      subtitle: '한림대학교',
      icon: GraduationCap,
      highlight: true
    },
    {
      year: '2025',
      month: '10',
      title: '스마트 ICT 디바이스 공모전 대상',
      subtitle: '과학기술정보통신부 장관상',
      icon: Trophy,
      highlight: true
    },
    {
      year: '2025',
      month: '09',
      title: '대학 창업 아이디어 챌린지 창의상',
      subtitle: '중소벤처기업부',
      icon: Medal
    },
    {
      year: '2025',
      month: '08',
      title: '동북권 ICT 창업 아이디어 경진대회 장려상',
      subtitle: '강원정보문화진흥원장상',
      icon: Medal
    },
    {
      year: '2025',
      month: '08',
      title: '강원 창업 탄탄대로 아이디어 공모전 대상',
      subtitle: 'KNU창업진흥원장상',
      icon: Trophy,
      highlight: true
    },
    {
      year: '2025',
      month: '03',
      title: '한림대학교 창업동아리 "비디오다본다" 설립',
      subtitle: '여정의 시작',
      icon: Rocket
    }
  ];

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-constrained">
        {/* Header */}
        <div className="mb-20 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-6">
            검증된 기술력, <br />
            인정받은 성과
          </h2>
          <p className="text-lg text-primary-600">
            짧은 기간 동안 이뤄낸 성과는 우연이 아닙니다. <br />
            끊임없는 연구 개발과 혁신으로 산업 현장의 안전을 선도합니다.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-primary-100 ml-3 md:ml-6 space-y-12 pb-12">
          {roadmap.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Dot */}
              <div className={`absolute left-[-5px] md:left-[-6px] top-2 w-3 h-3 md:w-4 md:h-4 rounded-full border-2 border-white ${event.highlight ? 'bg-accent shadow-[0_0_0_4px_rgba(0,102,255,0.2)]' : 'bg-primary-300'}`} />

              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 mb-2">
                <span className="text-sm font-bold text-primary-400 tracking-wider">
                  {event.year}.{event.month}
                </span>
                <h3 className={`text-xl font-bold ${event.highlight ? 'text-primary-900' : 'text-primary-700'}`}>
                  {event.title}
                </h3>
              </div>
              <p className="text-primary-500 font-medium">
                {event.subtitle}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default History;
