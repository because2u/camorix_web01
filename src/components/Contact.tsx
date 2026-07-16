"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Phone, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: '이메일 문의',
      description: 'support@camorix.com',
      action: 'mailto:support@camorix.com'
    },
    {
      icon: Phone,
      title: '전화 상담',
      description: '영업일 기준 24시간 내 회신',
      action: 'tel:010-0000-0000'
    },
    {
      icon: MessageSquare,
      title: '온라인 상담',
      description: '빠른 답변을 원하시면 이메일로',
      action: 'mailto:support@camorix.com'
    }
  ];

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container-constrained">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-primary-900 mb-6"
          >
            도입을 고려 중이신가요?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-primary-600 mx-auto"
          >
            귀사의 현장에 최적화된 인공지능 솔루션을 제안해 드립니다.
          </motion.p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactMethods.map((method, index) => (
            <motion.a
              key={index}
              href={method.action}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-50 p-8 rounded-2xl border border-primary-100 hover:border-accent/30 hover:shadow-premium transition-all duration-300 group flex flex-col items-center text-center h-full"
            >
              <div className="w-14 h-14 rounded-xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:bg-accent group-hover:text-white transition-colors duration-300 text-accent">
                <method.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-2 group-hover:text-accent transition-colors">
                {method.title}
              </h3>
              <p className="text-primary-600 text-sm">
                {method.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};



export default Contact;
