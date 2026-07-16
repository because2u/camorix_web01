"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, Footprints, BrainCircuit } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const projects = [
    {
        icon: BrainCircuit,
        category: "Company Solution",
        categoryTitle: "솔루션",
        title: "강의/발표 통합 플랫폼",
        slug: "premind",
        desc: "영상·음성·교안 기반 분석을 통해\n강의 및 발표를 지원하는 통합 에듀테크 플랫폼",
        features: ["강의/발표 자료 분석", "발표 자세 및 제스처 진단", "강의 발화 피드백", "학습 집중도 분석"],
        externalUrl: "https://www.premind.co.kr"
    },
    {
        icon: Footprints,
        category: "Development Service",
        categoryTitle: "프로젝트",
        title: "시니어 이상행동 감지 솔루션",
        slug: "fall",
        desc: "낙상, 욕창 실시간 감지",
        features: ["낙상 즉시 알림", "비접촉 모니터링"]
    },
    {
        icon: Activity,
        category: "Development Service",
        categoryTitle: "프로젝트",
        title: "열충격 결함 분석 솔루션",
        slug: "tgst",
        desc: "Thermal Gradient Shock Tester (TGST)",
        features: ["손상 면적 자동계산", "정비 시점 예측"]
    },
    {
        icon: AlertTriangle,
        category: "Development Service",
        categoryTitle: "프로젝트",
        title: "도로 위험 감지 솔루션",
        slug: "road",
        desc: "포트홀, 크랙 실시간 탐지",
        features: ["위험물 실시간 탐지", "스마트 유지보수"]
    }
];

const Projects: React.FC = () => {
    const solutions = projects.filter(p => p.category === "Company Solution");
    const devProjects = projects.filter(p => p.category === "Development Service");

    return (
        <section id="projects" className="section-padding bg-white">
            <div className="container-constrained">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <span className="text-accent font-semibold tracking-wider text-sm uppercase block mb-3">Our Solutions & Projects</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-6">
                        솔루션 및 프로젝트
                    </h2>
                    <p className="text-lg text-primary-600">
                        캐모릭스의 지능형 솔루션과 <br className="md:hidden" /> 주요 개발 프로젝트를 소개합니다.
                    </p>
                </div>

                {/* Solutions Section - Full Width Card for single solution */}
                <div className="mb-16">
                    <div className="grid grid-cols-1 gap-12">
                        {solutions.map((proj, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-primary-50 p-8 md:p-12 rounded-3xl border border-primary-100 transition-all duration-300 group flex flex-col lg:flex-row gap-8 md:gap-12 hover:border-accent/30 hover:shadow-premium"
                            >
                                <div className="flex-1 flex flex-col justify-center">
                                    <span className="text-sm font-bold text-accent mb-4 block tracking-widest uppercase">{proj.categoryTitle}</span>
                                    <h3 className="text-2xl md:text-4xl font-extrabold text-primary-900 mb-6">{proj.title}</h3>
                                    <p className="text-primary-600 mb-10 leading-relaxed text-lg whitespace-pre-line">
                                        {proj.desc}
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                                        {proj.features.map((feat, fIdx) => (
                                            <div key={fIdx} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-primary-100 text-sm font-bold text-primary-800 shadow-sm">
                                                <div className="w-2 h-2 rounded-full bg-accent" />
                                                {feat}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-auto">
                                        <a
                                            href={proj.externalUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex justify-center items-center px-10 py-4.5 rounded-2xl bg-primary-900 text-white text-base font-bold hover:bg-accent transition-all shadow-xl shadow-primary-900/10 active:scale-95"
                                        >
                                            솔루션 상세 보기 &rarr;
                                        </a>
                                    </div>
                                </div>
                                <div className="flex-1 aspect-[16/10] bg-white rounded-2xl overflow-hidden border border-primary-100 shadow-sm group-hover:border-accent/20 transition-colors relative">
                                    <Image src="/premind.PNG" alt="PREMIND" fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary-900/10 to-transparent pointer-events-none" />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Projects Section - Grid */}
                <div className="pt-16 border-t border-primary-100">
                    <div className="flex items-center gap-4 mb-12">
                        <h3 className="text-xl font-bold text-primary-900 whitespace-nowrap">프로젝트</h3>
                        <div className="h-px bg-primary-100 flex-1" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {devProjects.map((proj, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-8 rounded-2xl border border-primary-100 transition-all duration-300 group flex flex-col h-full hover:border-accent/30 hover:shadow-premium hover:-translate-y-1"
                            >
                                <div className="mb-6 flex-grow">
                                    <span className="text-xs font-bold text-primary-400 mb-2 block uppercase tracking-wider">{proj.categoryTitle}</span>
                                    <h3 className="text-lg font-bold text-primary-900 group-hover:text-accent transition-colors mb-4">{proj.title}</h3>
                                    <p className="text-primary-500 text-sm leading-relaxed mb-6 h-12 overflow-hidden">
                                        {proj.desc}
                                    </p>
                                    <div className="w-full aspect-video bg-gray-50 rounded-xl overflow-hidden border border-primary-50 mb-8 relative">
                                        {proj.slug === 'tgst' ? (
                                            <Image src="/NRC.png" alt="NRC Solution" fill className="object-cover" />
                                        ) : proj.slug === 'road' ? (
                                            <Image src="/road.png" alt="Road Safety Solution" fill className="object-cover" />
                                        ) : proj.slug === 'fall' ? (
                                            <Image src="/fall2.png" alt="Senior Care Solution" fill className="object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-primary-200">
                                                <Activity size={32} />
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <Link
                                    href={`/projects/${proj.slug}`}
                                    className="flex justify-center items-center w-full py-3.5 rounded-xl border border-primary-100 text-primary-600 text-sm font-bold hover:bg-primary-50 hover:border-accent/40 hover:text-accent transition-all active:scale-[0.98]"
                                >
                                    프로젝트 상세보기
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;
