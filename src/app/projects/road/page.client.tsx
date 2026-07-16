"use client";

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { ArrowRight, Map, Car, ShieldAlert } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const RoadPage: React.FC = () => {
    return (
        <div className="antialiased bg-white overflow-x-hidden">
            <Header />

            <main className="pt-20">
                {/* Solution Hero */}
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
                                    도로 위험물 감지 <br />
                                    <span className="text-accent">분석 솔루션</span>
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-xl text-primary-600 mb-10 leading-relaxed word-keep-all"
                                >
                                    차량에 장착하여 크랙, 포트홀 등 도로 위 위험물을 실시간으로 탐지하고, 도로 영역 구분 및 주변 객체 비식별화(Masking)를 수행하는 AI 솔루션입니다.
                                </motion.p>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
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
                                className="w-full lg:w-3/5" // Increased width from 1/2 to 3/5
                            >
                                <div className="aspect-video bg-gray-100 rounded-2xl shadow-xl overflow-hidden relative border border-primary-200 group flex items-center justify-center">
                                    <Image src="/road.png" alt="Road Hazard Detection" fill className="object-cover" />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Tech Specs */}
                <section className="section-padding bg-white">
                    <div className="container-constrained">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="bg-white p-8 rounded-2xl border border-primary-100 shadow-sm hover:shadow-md transition-shadow">
                                <ShieldAlert className="w-10 h-10 text-accent mb-6" />
                                <h3 className="text-xl font-bold text-primary-900 mb-4">도로 위험물 탐지</h3>
                                <p className="text-primary-600 leading-relaxed word-keep-all">
                                    주행 중인 차량에서 포트홀, 크랙, 낙하물 등 도로 위의 다양한 위험 요소를 실시간으로 식별하고 분류합니다.
                                </p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-primary-100 shadow-sm hover:shadow-md transition-shadow">
                                <Map className="w-10 h-10 text-accent mb-6" />
                                <h3 className="text-xl font-bold text-primary-900 mb-4">도로 영역 분석</h3>
                                <p className="text-primary-600 leading-relaxed word-keep-all">
                                    주행 가능한 도로 영역(Road Segmentation)을 정확히 구분하여 차선 이탈 경고 및 자율주행 보조 데이터를 생성합니다.
                                </p>
                            </div>
                            <div className="bg-white p-8 rounded-2xl border border-primary-100 shadow-sm hover:shadow-md transition-shadow">
                                <Car className="w-10 h-10 text-accent mb-6" />
                                <h3 className="text-xl font-bold text-primary-900 mb-4">객체 비식별화 (Masking)</h3>
                                <p className="text-primary-600 leading-relaxed word-keep-all">
                                    영상에 찍힌 주변 차량 번호판과 보행자의 얼굴을 실시간으로 마스킹(Masking)하여 개인정보를 완벽하게 보호합니다.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>


                {/* Partners */}
                <section className="py-20 bg-white border-t border-gray-200">
                    <div className="container-constrained text-center">
                        <p className="text-sm font-semibold text-primary-400 uppercase tracking-widest mb-12">Partners</p>
                        <div className="flex flex-wrap justify-center gap-y-8 gap-x-12 md:gap-16 items-center opacity-80 hover:opacity-100 transition-opacity">
                            <Image src="/Geomex.png" alt="Geomex" width={160} height={128} className="h-32 w-auto object-contain" />
                            <Image src="/Gangwon.svg" alt="강원대학교" width={160} height={128} className="h-32 w-auto object-contain" />
                        </div>
                    </div>
                </section>

                {/* Contact */}
                <section id="contact" className="py-24 bg-primary-50">
                    <div className="container-constrained max-w-4xl text-center">
                        <h2 className="text-3xl font-bold text-primary-900 mb-6">도로 안전, AI로 시작하세요</h2>
                        <p className="text-lg text-primary-600 mb-10">
                            지자체 및 유관 기관 담당자 분들의 문의를 기다립니다.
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

export default RoadPage;
