"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, ArrowUp, Instagram, Linkedin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };



  return (
    <footer className="relative bg-white text-primary-900 overflow-hidden border-t border-primary-100">
      <div className="relative container-constrained py-16">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.9fr)] xl:grid-cols-[minmax(0,1.45fr)_minmax(0,0.72fr)_minmax(0,0.88fr)_minmax(0,0.95fr)] gap-x-10 gap-y-10 lg:gap-x-12 xl:gap-x-14 mb-12">

          {/* Company Info - Spans 2 cols */}
          <div className="xl:pr-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center mb-6"
            >
              <div className="relative">
                <Image
                  src="/Logo.png"
                  alt="(주)캐모릭스"
                  width={150}
                  height={48}
                  className="h-full object-contain"
                />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-primary-600 mb-6 text-lg leading-relaxed max-w-lg"
            >
              오프라인 현장의 데이터화와 운영 효율을 위한 <br />
              <span className="font-bold text-primary-900">엔터프라이즈 인공지능 파트너</span>
            </motion.p>

            {/* Contact Info */}
            <div className="space-y-4">
              <motion.div
                className="flex items-start group transition-colors duration-250"
              >
                <MapPin className="w-5 h-5 text-accent mr-3 mt-1 shrink-0" />
                <span className="text-sm font-medium text-primary-600">강원특별자치도 춘천시 한림대학길 1<br />학생생활관 8관 Station C Core Office 4</span>
              </motion.div>

              {/* Social Icons Row */}
              <div className="flex items-center gap-4 mt-4">
                {/* Email */}
                <a
                  href="mailto:support@camorix.com"
                  className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-400 hover:text-white hover:bg-accent transition-all duration-300 hover:-translate-y-1"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/camorix.official/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-400 hover:text-white hover:bg-accent transition-all duration-300 hover:-translate-y-1"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>

                {/* Threads */}
                <a
                  href="https://www.threads.net/@camorix.official"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-400 hover:text-white hover:bg-accent transition-all duration-300 hover:-translate-y-1"
                  aria-label="Threads"
                >
                  <div className="w-5 h-5 flex items-center justify-center">
                    <span className="font-bold text-lg leading-none transform -translate-y-[1px]">@</span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/116863993"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-400 hover:text-white hover:bg-accent transition-all duration-300 hover:-translate-y-1"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="xl:pl-2">
            <h3 className="font-bold text-primary-900 mb-4 text-sm uppercase tracking-widest text-primary-400">회사 소개</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-primary-600 hover:text-accent transition-all font-medium hover:translate-x-1 inline-block">기업 소개</Link></li>
              <li><Link href="/news" className="text-primary-600 hover:text-accent transition-all font-medium hover:translate-x-1 inline-block">뉴스 미디어</Link></li>
              <li><a href="https://www.opsoai.com/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-accent transition-all font-medium hover:translate-x-1 inline-block">기술 블로그</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-primary-900 mb-4 text-sm uppercase tracking-widest text-primary-400">제품</h3>
            <ul className="space-y-2 mb-6">
              <li>
                <a href="https://www.premind.co.kr" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-accent transition-all font-medium hover:translate-x-1 inline-block">
                  프리마인드 (PREMIND)
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-primary-900 mb-4 text-sm uppercase tracking-widest text-primary-400">프로젝트</h3>
            <ul className="space-y-2">
              <li><Link href="/projects/tgst" className="text-primary-600 hover:text-accent transition-all font-medium hover:translate-x-1 inline-block">열충격 결함 분석 솔루션</Link></li>
              <li><Link href="/projects/road" className="text-primary-600 hover:text-accent transition-all font-medium hover:translate-x-1 inline-block">도로 위험 감지 솔루션</Link></li>
              <li><Link href="/projects/fall" className="text-primary-600 hover:text-accent transition-all font-medium hover:translate-x-1 inline-block">시니어 이상행동 감지 솔루션</Link></li>
            </ul>
          </div>

          <div className="flex flex-col justify-end gap-8 xl:pl-2">
            {/* Back to Top Button */}
            <button
              onClick={scrollToTop}
              className="w-full sm:w-auto xl:w-full min-w-[220px] bg-primary-100 hover:bg-primary-200 text-primary-900 px-6 py-3 rounded-lg transition-all duration-200 font-semibold text-sm flex items-center justify-center group cursor-pointer self-start xl:self-auto"
            >
              <ArrowUp className="w-4 h-4 mr-2 group-hover:-translate-y-1 transition-transform duration-200" />
              맨 위로
            </button>
          </div>


        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-200 pt-8 mt-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-center text-sm text-primary-500">
            <div>
              <span className="mr-2">© 2025 (주)캐모릭스.</span>
              <span>All rights reserved.</span>
            </div>

            <div className="text-left lg:text-right">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:justify-end">
                <span>대표이사: 정재민</span>
                <span className="w-px h-3 bg-primary-300" />
                <span>사업자등록번호: 594-86-03864</span>
                <span className="w-px h-3 bg-primary-300" />
                <span>Privacy First Technology</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
