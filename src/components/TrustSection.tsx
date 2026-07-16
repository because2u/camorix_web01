"use client";

import React from 'react';

const metrics = [
    { value: "99.9%", label: "시스템 가용성", sub: "안정적인 무중단 운영" },
    { value: "95%+", label: "실환경 정확도", sub: "다양한 현장 최적화" },
    { value: "24/7", label: "무중단 영상처리", sub: "데이터 유실 없는 안정적 운영" },
    { value: "Real-time", label: "실시간 추론", sub: "지연 없는 현장 데이터 분석" },
];

const TrustSection: React.FC = () => {
    return (
        <section className="py-24 bg-gray-50 text-primary-900">
            <div className="container-constrained">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary-900">
                            중요 인프라를 위한 <br />
                            검증된 신뢰성
                        </h2>
                        <p className="text-primary-600 text-lg leading-relaxed mb-8">
                            대기업 및 공공기관의 필수 보안 기준을 충족하는 안정성.<br />
                            캐모릭스는 멈추지 않는 감시 시스템으로 고객의 자산을 보호합니다.
                        </p>
                        <div className="flex gap-4">
                            <div className="px-4 py-2 bg-white rounded border border-primary-200 text-sm font-semibold text-primary-700 shadow-sm">
                                엔터프라이즈 보안
                            </div>
                            <div className="px-4 py-2 bg-white rounded border border-primary-200 text-sm font-semibold text-primary-700 shadow-sm">
                                ISO 품질 경영
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        {metrics.map((m, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-xl border border-primary-200 shadow-sm hover:shadow-md transition-shadow">
                                <div className="text-4xl md:text-5xl font-bold text-primary-900 mb-2">{m.value}</div>
                                <div className="text-primary-700 font-medium mb-1">{m.label}</div>
                                <div className="text-primary-500 text-xs">{m.sub}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrustSection;
