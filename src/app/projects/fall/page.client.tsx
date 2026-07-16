"use client";

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { ArrowRight, HeartPulse, UserCheck, Siren } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const FallPage: React.FC = () => {
    return (
        <div className="antialiased bg-white overflow-x-hidden">
            <Header />

            <main className="pt-20">
                <section className="bg-primary-50 py-20 lg:py-32">
                    <div className="container-constrained">
                        <div className="flex flex-col lg:flex-row items-center gap-16">
                            <div className="max-w-2xl lg:w-1/2">
                                <motion.h1
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                    className="text-4xl lg:text-6xl font-bold text-primary-900 mb-6 leading-tight"
                                >
                                    시니어 행동 감지 <br />
                                    <span className="text-accent">알림 및 기록 솔루션</span>
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-xl text-primary-600 mb-10 leading-relaxed"
                                >
                                    요양시설, 병실에서 발생하는 낙상, 이상 행동을 비접촉식 비전 AI로 감지하고, 돌봄 기록을 자동화하는 시니어 안전 솔루션
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="flex gap-4"
                                >
                                    <Link href="/#contact" className="btn-enterprise">
                                        협업 문의
                                    </Link>
                                </motion.div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 }}
                                className="w-full lg:w-3/5" // Increased width
                            >
                                {/* Image Placeholder */}
                                <div className="aspect-video bg-gray-100 rounded-2xl shadow-xl overflow-hidden relative border border-primary-200 group flex items-center justify-center">
                                    <Image src="/fall2.png" alt="Senior Care Solution" fill className="object-cover" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <section className="section-padding bg-white">
                    <div className="container-constrained">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="bg-white p-8 rounded-2xl border border-primary-100 shadow-sm hover:shadow-md transition-shadow">
                                <Siren className="w-10 h-10 text-accent mb-6" />
                                <h3 className="text-xl font-bold text-primary-900 mb-4">온디바이스 AI 감지</h3>
                                <p className="text-primary-600 leading-relaxed">
                                    낙상, 병상 이탈, 욕창 위험 등 다양한 이상 행동을 실시간으로 감지하며, 엣지(On-device) 처리로 즉각 반응합니다.
                                </p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-primary-100 shadow-sm hover:shadow-md transition-shadow">
                                <UserCheck className="w-10 h-10 text-accent mb-6" />
                                <h3 className="text-xl font-bold text-primary-900 mb-4">프라이버시 보호 설계</h3>
                                <p className="text-primary-600 leading-relaxed">
                                    이미지를 저장하지 않고 비식별 처리된 데이터만 활용하여 요양실 내 CCTV 설치의 개인정보 문제를 해결합니다.
                                </p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-primary-100 shadow-sm hover:shadow-md transition-shadow">
                                <HeartPulse className="w-10 h-10 text-accent mb-6" />
                                <h3 className="text-xl font-bold text-primary-900 mb-4">돌봄 기록 자동화</h3>
                                <p className="text-primary-600 leading-relaxed">
                                    일일 돌봄 기록지를 자동으로 생성하고 요약 보고서를 제공하여, 돌봄 인력의 행정 업무 부담을 획기적으로 줄여줍니다.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>


                {/* Partners */}
                <section className="py-20 bg-white border-t border-gray-200">
                    <div className="container-constrained text-center">
                        <p className="text-sm font-semibold text-primary-400 uppercase tracking-widest mb-12">Trusted Partners</p>
                        <div className="flex flex-wrap justify-center gap-y-8 gap-x-12 md:gap-16 items-center opacity-80 hover:opacity-100 transition-opacity">
                            <Image src="/Geomex.png" alt="Geomex" width={160} height={128} className="h-32 w-auto object-contain" />
                            <Image src="/Gangwon.svg" alt="강원대학교" width={160} height={128} className="h-32 w-auto object-contain" />
                        </div>
                    </div>
                </section>

                {/* Contact */}
                <section id="contact" className="py-24 bg-primary-50">
                    <div className="container-constrained max-w-4xl text-center">
                        <h2 className="text-3xl font-bold text-primary-900 mb-6">안전한 돌봄 환경을 만드세요</h2>
                        <p className="text-lg text-primary-600 mb-10">
                            요양병원 및 복지관 도입 상담을 환영합니다.
                        </p>
                        <Link href="/#contact" className="btn-enterprise flex items-center gap-2 mx-auto w-fit">
                            협업 문의하기 <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
};

export default FallPage;
