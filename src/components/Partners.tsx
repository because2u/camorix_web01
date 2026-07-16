"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const partners = [
  { name: '한림대학교', logoUrl: '/Hallym.svg' },
  { name: '한림대학교의료원', logoUrl: '/HallymH.svg' },
  { name: '(주)지오멕스소프트', logoUrl: '/Geomex.png' },
  { name: '강원대학교', logoUrl: '/Gangwon.svg' },
  { name: '강원지식재산센터', logoUrl: '/ripc.png' },
  { name: 'University of Toronto', logoUrl: '/toronto.png' },
  { name: 'University of Ottawa', logoUrl: '/uOttawa.png' },
  { name: '(주)온율아이티', logoUrl: '/onyulit.png' },
  { name: 'Unleashifai Inc', logoUrl: '/unleashifai.png' },
];

const Partners: React.FC = () => {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-constrained">
        <div className="text-center max-w-3xl mx-auto mb-16">

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-primary-900 mb-6"
          >
            함께하는 파트너
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-primary-600"
          >
            캐모릭스와 함께 기술 혁신을 만들어가는 든든한 파트너들입니다.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12 items-center justify-items-center">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="w-full flex justify-center grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300"
            >
              <div className="relative h-16 w-32 md:w-40 flex items-center justify-center">
                <Image
                  src={partner.logoUrl}
                  alt={partner.name}
                  width={160}
                  height={80}
                  className="object-contain max-h-full max-w-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
