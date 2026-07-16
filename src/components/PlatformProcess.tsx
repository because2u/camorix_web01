"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ScanEye, Cpu, Siren, FileBarChart } from 'lucide-react';

const steps = [
  {
    icon: ScanEye,
    title: "1. 데이터 수집",
    desc: "오프라인 현장의 다양한 데이터를 실시간으로 수집하고 디지털 리포트로 전환합니다."
  },
  {
    icon: Cpu,
    title: "2. 지능형 분석",
    desc: "머신러닝 모델이 현장의 흐름을 실시간으로 분석하고 운영에 필요한 핵심 지표를 추출합니다."
  },
  {
    icon: Siren,
    title: "3. 인사이트 제공",
    desc: "분석된 데이터를 바탕으로 실시간 운영 가이드를 제공하여 최적의 의사결정을 지원합니다."
  },
  {
    icon: FileBarChart,
    title: "4. 운영 최적화",
    desc: "누적된 데이터를 분석하여 비즈니스 모델을 개선하고 현장의 운영 효율을 극대화합니다."
  }
];

const PlatformProcess: React.FC = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container-constrained">
        <div className="mb-16 md:mb-24 max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-6">
            데이터에서 최적화까지 <br />
            지능형 운영 프로세스
          </h2>
          <p className="text-lg text-primary-600 leading-relaxed">
            단순한 기록이 아닙니다. <br className="hidden md:block" />
            데이터 수집부터 운영 최적화까지, 모든 단계가 유기적으로 연결된 지능형 프로세스를 제공합니다.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[2.5rem] left-0 right-0 h-[2px] bg-primary-100 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="relative z-10 bg-white md:bg-transparent pt-0 md:pt-0"
              >
                <div className="w-20 h-20 bg-white border border-primary-200 rounded-2xl flex items-center justify-center mb-6 shadow-sm relative mx-auto md:mx-0">
                  <div className="hidden md:block absolute inset-0 bg-white rounded-2xl z-[-1]" /> {/* Blocks the line behind */}
                  <step.icon className="w-8 h-8 text-accent" />
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-xl font-bold text-primary-900 mb-3">{step.title}</h3>
                  <p className="text-primary-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlatformProcess;
