"use client";

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Download, Zap, Lightbulb, Heart, Users } from 'lucide-react';
import Image from 'next/image';

const AboutPage: React.FC = () => {
    return (
        <div className="antialiased bg-white overflow-x-hidden">
            <Header />

            <main className="pt-20">
                {/* 1. HERO SECTION (Light Theme) */}
                <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 to-white">
                    <div className="absolute inset-0 z-0">
                        {/* Optional: Subtle pattern or light background image */}
                        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>
                    </div>

                    <div className="relative z-20 text-center container-constrained px-6">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-primary-900"
                        >
                            디지털 기술로<br />
                            <span className="text-accent">현장의 가치</span>를 높입니다
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-lg md:text-xl text-primary-600 max-w-2xl mx-auto font-medium"
                        >
                            우리의 미션은 인공지능 기술로 오프라인 현장의 데이터를 가시화하고,<br className="hidden md:block" />
                            더욱 효율적이고 지능적인 운영이 가능한 환경을 구축하는 것입니다.
                        </motion.p>
                    </div>
                </section>

                {/* 2. MISSION & STATS */}
                <section className="py-24 bg-white">
                    <div className="container-constrained text-center">
                        <div className="max-w-4xl mx-auto mb-20">
                            <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-8 leading-tight">
                                현장의 변화를 선도하는 <span className="text-accent">인공지능 솔루션 전문 기업</span>
                            </h2>
                            <p className="text-primary-600 leading-relaxed text-lg">
                                캐모릭스는 인공지능 기술을 기반으로, 기존에는 기록되지 않던 오프라인 현장의 다양한 데이터를 실시간으로 분석하고, 이를 디지털화하여 새로운 가치로 전환하는 데 집중하고 있습니다. 물리적인 공간에서 발생하는 행동과 상황을 데이터로 바꾸고, 이를 통해 의사결정에 활용할 수 있도록 만드는 인공지능 솔루션을 개발합니다.
                            </p>
                        </div>

                        {/* Stats Grid - Updated Numbers */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-b border-gray-100 py-16 bg-gray-50/50 rounded-2xl">
                            <div className="p-4">
                                <div className="text-sm text-primary-500 mb-2 font-medium">설립년도</div>
                                <div className="text-4xl font-bold text-primary-900">2026<span className="text-xl text-primary-400 font-normal ml-1">년</span></div>
                            </div>
                            <div className="p-4">
                                <div className="text-sm text-primary-500 mb-2 font-medium">대표이사</div>
                                <div className="text-2xl font-bold text-primary-900 mt-2">정재민</div>
                            </div>
                            <div className="p-4">
                                <div className="text-sm text-primary-500 mb-2 font-medium">파트너사</div>
                                <div className="text-4xl font-bold text-primary-900">10<span className="text-accent">+</span></div>
                            </div>
                            <div className="p-4">
                                <div className="text-sm text-primary-500 mb-2 font-medium">임직원 수</div>
                                <div className="text-4xl font-bold text-primary-900">5<span className="text-accent">+</span></div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 3. CORE VALUES (WORK RULES) */}
                <section className="py-24 bg-gray-50">
                    <div className="container-constrained">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                            <div>
                                <h2 className="text-3xl font-bold text-primary-900 mb-2">WORK RULES</h2>
                                <p className="text-primary-500">CAMORIX가 일하는 방식과 원칙</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { icon: Users, title: '최고 전문성', desc: '각 분야 최고의 전문가들이 모여 최상의 솔루션을 만듭니다.' },
                                { icon: Zap, title: '시너지 창출', desc: '다양한 기술의 융합을 통해 새로운 고객 가치를 창출합니다.' },
                                { icon: Heart, title: '사용자 중심', desc: '모든 기술 개발의 중심에는 사용자 편의와 운영 효율이 있습니다.' },
                                { icon: Lightbulb, title: '트렌드 선도', desc: '끊임없는 연구개발로 인공지능 솔루션 시장을 선도합니다.' }
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    viewport={{ once: true }}
                                    className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:border-accent/30 hover:shadow-lg transition-all duration-300 group"
                                >
                                    <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <item.icon className="w-7 h-7" />
                                    </div>
                                    <h3 className="text-xl font-bold text-primary-900 mb-3">{item.title}</h3>
                                    <p className="text-primary-600 text-[15px] leading-relaxed">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4. COMPANY IDENTITY (CI) */}
                <section className="py-24 bg-white">
                    <div className="container-constrained">
                        <div className="mb-16 text-center">
                            <h2 className="text-3xl font-bold text-primary-900 mb-4">COMPANY IDENTITY</h2>
                            <p className="text-primary-600 max-w-2xl mx-auto">
                                CAMORIX의 로고는 &apos;세상을 보는 새로운 눈&apos;을 상징합니다.<br />
                                기술적 정밀함과 인간 중심의 따뜻함을 그라데이션 컬러로 표현했습니다.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {/* 1. Symbol Logo */}
                            <div className="bg-gray-50 rounded-2xl p-10 flex flex-col items-center justify-between text-center group hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                                <div className="h-32 relative w-32 mb-8 flex-shrink-0">
                                    <Image src="/logo_symbol_new.png" alt="Symbol Mark" fill className="object-contain" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-primary-900 mb-4">Symbol Mark</h4>
                                    <a href="/logo_symbol_new.png" download className="inline-flex items-center justify-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-primary-600 hover:border-accent hover:text-accent transition-colors">
                                        <Download className="w-4 h-4 mr-2" /> PNG 다운로드
                                    </a>
                                </div>
                            </div>

                            {/* 2. Wordmark Logo */}
                            <div className="bg-gray-50 rounded-2xl p-10 flex flex-col items-center justify-between text-center group hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                                <div className="h-24 relative w-full mb-8 flex-shrink-0">
                                    <Image src="/logo_wordmark.png" alt="Wordmark Logo" fill className="object-contain" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-primary-900 mb-4">Wordmark Logo</h4>
                                    <a href="/logo_wordmark.png" download className="inline-flex items-center justify-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-primary-600 hover:border-accent hover:text-accent transition-colors">
                                        <Download className="w-4 h-4 mr-2" /> PNG 다운로드
                                    </a>
                                </div>
                            </div>

                            {/* 3. Official Logo */}
                            <div className="bg-gray-50 rounded-2xl p-10 flex flex-col items-center justify-between text-center group hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-gray-100">
                                <div className="h-24 relative w-full mb-8 flex-shrink-0">
                                    <Image src="/logo_official.png" alt="Official Logo" fill className="object-contain" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-primary-900 mb-4">Official Logo</h4>
                                    <a href="/logo_official.png" download className="inline-flex items-center justify-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-primary-600 hover:border-accent hover:text-accent transition-colors">
                                        <Download className="w-4 h-4 mr-2" /> PNG 다운로드
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* 5. BOTTOM CTA - Light Theme */}
                <section className="py-24 bg-gradient-to-br from-blue-50/50 to-white relative overflow-hidden border-t border-primary-50">
                    {/* Abstract Circle/Glow Effect */}
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

                    <div className="container-constrained relative z-10 text-center">
                        <h2 className="text-3xl md:text-5xl font-bold text-primary-900 mb-8 leading-tight">
                            CAMORIX와 함께<br />
                            비즈니스의 변화와 혁신을 시작하세요
                        </h2>
                        <div className="flex justify-center gap-4">
                            <Link href="/#contact" className="px-8 py-4 bg-primary-900 text-white font-bold rounded-xl hover:bg-primary-800 transition-colors shadow-xl shadow-primary-900/10">
                                파트너십 문의하기
                            </Link>
                        </div>
                    </div>
                </section>

                <Footer />
            </main>
        </div>
    );
};

export default AboutPage;
