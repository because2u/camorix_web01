"use client";

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { ArrowRight, ScanLine, AlertOctagon, Settings } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image'; // Importing Image for optimization

const NRCPage: React.FC = () => {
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
                                    className="text-4xl lg:text-6xl font-bold text-primary-900 mb-6 leading-tight word-keep-all"
                                >
                                    시설물 표면 손상 및 <br />
                                    <span className="text-accent">계측 분석 솔루션</span>
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-xl text-primary-600 mb-10 leading-relaxed word-keep-all"
                                >
                                    페인트 손상 면적을 정밀 측정하고 아날로그 검침기의 숫자를 자동 인식하여, 사후 관리와 유지보수를 효율화하는 AI 비전 소프트웨어입니다.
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
                                <div className="aspect-video bg-gray-100 rounded-2xl shadow-xl overflow-hidden relative border border-primary-200 group flex items-center justify-center">
                                    <Image src="/NRC.png" alt="Facility Analysis Solution" fill className="object-cover" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <section className="section-padding bg-white">
                    <div className="container-constrained">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="bg-white p-8 rounded-2xl border border-primary-100 shadow-sm hover:shadow-md transition-shadow">
                                <ScanLine className="w-10 h-10 text-accent mb-6" />
                                <h3 className="text-xl font-bold text-primary-900 mb-4">손상 면적 정밀 측정</h3>
                                <p className="text-primary-600 leading-relaxed word-keep-all">
                                    구조물의 페인트 벗겨짐이나 부식 면적을 픽셀 단위로 정밀하게 측정하여 보수 물량을 정확히 산출합니다.
                                </p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-primary-100 shadow-sm hover:shadow-md transition-shadow">
                                <AlertOctagon className="w-10 h-10 text-accent mb-6" />
                                <h3 className="text-xl font-bold text-primary-900 mb-4">검침기 숫자 자동 인식</h3>
                                <p className="text-primary-600 leading-relaxed word-keep-all">
                                    현장의 아날로그/디지털 계측기 숫자를 비전 AI로 인식하여 데이터화함으로써 수기 점검의 오류를 방지합니다.
                                </p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-primary-100 shadow-sm hover:shadow-md transition-shadow">
                                <Settings className="w-10 h-10 text-accent mb-6" />
                                <h3 className="text-xl font-bold text-primary-900 mb-4">유지보수 효율화</h3>
                                <p className="text-primary-600 leading-relaxed word-keep-all">
                                    객관적인 손상 데이터와 계측 기록을 바탕으로 최적의 보수 시점을 결정하여 유지관리 비용을 절감합니다.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>


                {/* Partners */}
                <section className="py-20 bg-white border-t border-gray-200">
                    <div className="container-constrained text-center">
                        <p className="text-sm font-semibold text-primary-400 uppercase tracking-widest mb-12">Trusted Manufacturing Partners</p>
                        <div className="flex flex-wrap justify-center gap-y-8 gap-x-12 md:gap-16 items-center opacity-80 hover:opacity-100 transition-opacity">
                            <Image src="/unleashifai.png" alt="Unleashifai" width={160} height={80} className="h-16 w-auto object-contain" />
                            <Image src="/toronto.png" alt="University of Toronto" width={160} height={80} className="h-16 w-auto object-contain" />
                        </div>
                    </div>
                </section>

                {/* Contact */}
                <section id="contact" className="py-24 bg-primary-50">
                    <div className="container-constrained max-w-4xl text-center">
                        <h2 className="text-3xl font-bold text-primary-900 mb-6">불량률 0%에 도전하세요</h2>
                        <p className="text-lg text-primary-600 mb-10">
                            전문가가 귀사의 제조 공정을 분석하여 맞춤형 비전 솔루션을 제안합니다.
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

export default NRCPage;
