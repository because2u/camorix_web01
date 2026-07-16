"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <span className="text-accent font-bold text-6xl md:text-8xl block mb-4">404</span>
                <h1 className="text-2xl md:text-4xl font-bold text-primary-900 mb-6">
                    페이지를 찾을 수 없습니다
                </h1>
                <p className="text-primary-500 text-lg mb-10 max-w-md mx-auto">
                    요청하신 페이지가 삭제되었거나 잘못된 경로입니다. <br />
                    입력하신 주소를 다시 한번 확인해 주세요.
                </p>

                <Link
                    href="/"
                    className="inline-flex items-center justify-center px-8 py-4 bg-primary-900 text-white font-semibold rounded-lg hover:bg-primary-800 transition-all duration-200"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    메인으로 돌아가기
                </Link>
            </motion.div>
        </div>
    );
}
