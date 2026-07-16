"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Separate state for each dropdown
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  interface NavigationSubItem {
    name: string;
    href: string;
    description: string;
    disabled?: boolean;
    isExternal?: boolean;
    isChild?: boolean;
  }

  interface NavigationItem {
    name: string;
    href: string;
    hasDropdown?: boolean;
    dropdownId?: string;
    subItems?: NavigationSubItem[];
    isExternal?: boolean;
  }

  const navigation: NavigationItem[] = [
    { name: '기업 소개', href: '/about' },
    {
      name: '제품',
      href: '#',
      hasDropdown: true,
      dropdownId: 'company-products',
      subItems: [
        { name: '프리마인드 (PREMIND)', href: 'https://www.premind.co.kr', description: '강의 및 발표 통합 분석 플랫폼', isExternal: true }
      ]
    },
    {
      name: '프로젝트',
      href: '#',
      hasDropdown: true,
      dropdownId: 'dev-services',
      subItems: [
        { name: '열충격 결함 분석 솔루션', href: '/projects/tgst', description: 'Thermal Gradient Shock Tester (TGST)' },
        { name: '도로 위험 감지 솔루션', href: '/projects/road', description: '포트홀, 크랙 실시간 탐지' },
        { name: '시니어 이상행동 감지 솔루션', href: '/projects/fall', description: '낙상, 욕창 실시간 감지' }
      ]
    },
    // Removed Service category for focus cleanup
    { name: '뉴스 미디어', href: '/news' },
    {
      name: '개발 블로그',
      href: 'https://www.opsoai.com/',
      isExternal: true
    }
  ];

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled
        ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-primary-100/50'
        : 'bg-white/60 backdrop-blur-sm'
        }`}>

        <div className="relative container mx-auto px-8 max-w-[1400px]">
          <div className="flex items-center justify-between h-20">

            {/* Logo */}
            <div className="flex items-center">
              <div className="relative h-12 flex items-center justify-center">
                <Link href="/" className="inline-block">
                  <Image
                    src="/Logo.png"
                    alt="CAMORIX"
                    width={140}
                    height={48}
                    className="h-full object-contain cursor-pointer"
                    priority
                  />
                </Link>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative group"
                  onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.dropdownId || null)}
                  onMouseLeave={() => item.hasDropdown && setActiveDropdown(null)}
                >
                  <Link
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    className="relative py-2 text-primary-600 hover:text-accent font-medium text-[15px] transition-colors duration-200 flex items-center"
                    style={{ letterSpacing: '-0.01em' }}
                  >
                    <span>{item.name}</span>
                    {item.hasDropdown && (
                      <ChevronDown className="w-4 h-4 ml-1 text-primary-400 group-hover:text-accent transition-colors duration-200" />
                    )}
                    {item.isExternal && (
                      <ExternalLink className="w-3 h-3 ml-1 text-primary-400 group-hover:text-accent" />
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  {item.hasDropdown && (
                    <AnimatePresence>
                      {activeDropdown === item.dropdownId && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-premium border border-primary-100 p-2 z-50"
                        >
                          <div className="space-y-1">
                            {item.subItems?.map((subItem) => (
                              subItem.disabled ? (
                                <div key={subItem.name} className="block p-4 rounded-lg bg-transparent cursor-not-allowed opacity-40 grayscale">
                                  <div className="font-semibold text-black mb-1 text-[14px] opacity-50" style={{ letterSpacing: '-0.01em' }}>
                                    {subItem.name}
                                  </div>
                                  <div className="text-[13px] text-gray-500 leading-relaxed">
                                    {subItem.description}
                                  </div>
                                </div>
                              ) : (
                                <Link
                                  key={subItem.name}
                                  href={subItem.href}
                                  target={subItem.isExternal ? "_blank" : undefined}
                                  onClick={(e) => {
                                    if (subItem.href === '#') {
                                      e.preventDefault();
                                    }
                                  }}
                                  className={`block p-4 rounded-lg hover:bg-primary-50 transition-colors group ${subItem.isChild
                                      ? 'ml-4 pl-4 border-l border-primary-200/80 hover:border-accent/40 bg-primary-50/20'
                                      : ''
                                    }`}
                                >
                                  <div className="font-semibold text-black mb-1 text-[14px] transition-colors flex items-center" style={{ letterSpacing: '-0.01em' }}>
                                    {subItem.isChild && <span className="text-gray-400 mr-1.5 font-normal">↳</span>}
                                    {subItem.name}
                                  </div>
                                  <div className="text-[13px] text-gray-600 leading-relaxed">
                                    {subItem.description}
                                  </div>
                                </Link>
                              )
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* CTA Section */}
            <div className="hidden lg:flex items-center space-x-4">
              <Link
                href="/#contact"
                className="px-6 py-2.5 bg-primary-900 text-white rounded-lg font-semibold text-[14px] transition-all duration-200 hover:bg-primary-800"
                style={{ letterSpacing: '-0.01em' }}
              >
                문의하기
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-primary-900 hover:text-primary-600 transition-colors duration-200"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay - V3 Final Fix outside <header> */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 z-[9999] bg-white lg:hidden flex flex-col h-screen"
          >
            {/* Mobile Menu Header */}
            <div className="flex items-center justify-between h-20 px-8 border-b border-primary-100 flex-shrink-0">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                <Image
                  src="/Logo.png"
                  alt="CAMORIX"
                  width={130}
                  height={44}
                  className="h-11 w-auto object-contain"
                />
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-3 text-primary-900 hover:text-accent transition-colors active:scale-95"
              >
                <X size={32} />
              </button>
            </div>

            {/* Mobile Menu Items - Scrollable area */}
            <div className="flex-1 overflow-y-auto px-8 py-10 pb-20">
              <nav className="space-y-12">
                {navigation.map((item) => (
                  <div key={item.name} className="space-y-6">
                    {item.hasDropdown ? (
                      <div className="space-y-6">
                        <div className="flex items-center gap-3">
                          <div className="h-px bg-primary-100 flex-1" />
                          <h3 className="text-sm font-black text-accent uppercase tracking-widest px-1 whitespace-nowrap">
                            {item.name}
                          </h3>
                          <div className="h-px bg-primary-100 flex-1" />
                        </div>
                        <div className="grid gap-4">
                          {item.subItems?.map((subItem) => (
                            <div key={subItem.name}>
                              {subItem.disabled ? (
                                <div className="block p-4 rounded-lg bg-transparent cursor-not-allowed opacity-50 grayscale border border-primary-100">
                                  <p className="text-sm font-bold text-black">{subItem.name}</p>
                                  {subItem.description && (
                                    <p className="text-xs text-gray-500 mt-1">{subItem.description}</p>
                                  )}
                                </div>
                              ) : (
                                <Link
                                  href={subItem.href}
                                  target={subItem.isExternal ? "_blank" : undefined}
                                  className={`group p-5 rounded-2xl border border-primary-100 transition-all hover:border-accent/40 bg-white hover:bg-primary-50 active:bg-primary-50 shadow-sm hover:shadow-md block ${subItem.isChild ? 'ml-6 border-l-4 border-l-indigo-400 bg-primary-50/10' : ''
                                    }`}
                                  onClick={(e) => {
                                    if (subItem.href === '#') {
                                      e.preventDefault();
                                      return;
                                    }
                                    setIsMobileMenuOpen(false);
                                  }}
                                >
                                  <div className="flex justify-between items-start mb-2">
                                    <span className="text-base font-bold text-black transition-colors leading-tight flex items-center">
                                      {subItem.isChild && <span className="text-gray-400 mr-1.5 font-normal">↳</span>}
                                      {subItem.name}
                                    </span>
                                  </div>
                                  <p className="text-sm text-gray-600 transition-colors leading-snug">
                                    {subItem.description}
                                  </p>
                                </Link>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        target={item.isExternal ? "_blank" : undefined}
                        className="flex items-center justify-between py-1 px-1 group active:scale-[0.98] transition-all"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <span className="text-xl font-black text-primary-900 group-hover:text-accent transition-colors">
                          {item.name}
                        </span>
                        {item.isExternal ? (
                          <div className="p-1.5 bg-primary-50 rounded-full group-hover:bg-accent/10 transition-colors">
                            <ExternalLink className="w-4 h-4 text-primary-400 group-hover:text-accent" />
                          </div>
                        ) : (
                          <ChevronDown className="w-6 h-6 text-primary-300 -rotate-90 group-hover:text-accent transition-colors" />
                        )}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="mt-16 pt-10 border-t border-primary-100">
                <Link
                  href="/#contact"
                  className="flex items-center justify-center w-full py-4.5 bg-primary-900 text-white rounded-2xl font-black text-lg shadow-xl shadow-primary-900/20 active:scale-[0.97] transition-all hover:bg-accent"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  문의하기
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
