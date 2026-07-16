"use client";

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import Image from 'next/image';
import { newsData } from '@/lib/newsData';

const NewsPage: React.FC = () => {
    return (
        <div className="antialiased bg-white">
            <Header />
            <main className="pt-32 md:pt-48 pb-24">
                <div className="container-constrained">
                    <div className="mb-16 border-b border-primary-100 pb-8">
                        <h1 className="text-4xl md:text-6xl font-bold text-primary-900 mb-6">News & Media</h1>
                        <p className="text-xl text-primary-600">CAMORIX의 최신 수상 소식과 언론 보도를 전해드립니다.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {newsData.map((news, idx) => (
                            <a
                                href={news.externalUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                key={news.id}
                                className="block h-full group"
                            >
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex flex-col h-full bg-white rounded-xl border border-primary-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                                >
                                    <div className="aspect-[4/3] bg-primary-50 overflow-hidden relative border-b border-primary-50">
                                        <Image
                                            src={news.imgUrl}
                                            alt={news.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1 rounded text-xs font-bold text-primary-900 uppercase shadow-sm">
                                            {news.category}
                                        </div>
                                    </div>

                                    <div className="p-6 flex flex-col flex-grow">
                                        <div className="flex items-center gap-2 text-sm text-primary-500 mb-3">
                                            <Calendar className="w-4 h-4" />
                                            <span>{news.date}</span>
                                        </div>

                                        <h3 className="text-xl font-bold text-primary-900 mb-3 leading-tight group-hover:text-accent transition-colors">
                                            {news.title}
                                        </h3>

                                        <p className="text-primary-600 text-sm leading-relaxed mb-6 line-clamp-4 flex-grow">
                                            {news.desc}
                                        </p>

                                        <div className="pt-4 border-t border-primary-50 mt-auto">
                                            <div className="flex flex-wrap gap-2">
                                                {news.tags.map((tag, tIdx) => (
                                                    <span key={tIdx} className="text-xs px-2 py-1 bg-primary-50 text-primary-600 rounded-md font-medium">
                                                        #{tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </a>
                        ))}                  </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default NewsPage;
