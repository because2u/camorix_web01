import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function OunsePrivacyPage() {
    return (
        <div className="flex flex-col min-h-screen bg-canvas">
            {/* Header */}
            <Header />

            {/* Main Content */}
            <main className="flex-grow pt-32 pb-20 md:pt-40 md:pb-24">
                <div className="container-constrained max-w-4xl">
                    <div className="mb-12 text-center">
                        <span className="text-primary font-medium tracking-widest text-[13px] uppercase block mb-[16px] font-mono">Policies</span>
                        <h1 className="text-3xl md:text-4xl font-semibold text-ink mb-4 tracking-[-1px]">
                            오운세 개인정보처리방침
                        </h1>
                        <p className="text-lg text-ink-muted">
                            (주)캐모릭스가 제공하는 오운세 서비스의 개인정보처리방침입니다.
                        </p>
                    </div>

                    <div className="text-ink-muted bg-surface-1 p-8 md:p-12 rounded-2xl border border-hairline shadow-xl edge-light">
                        <div className="mb-8 p-6 bg-surface-2 text-ink rounded-xl border border-hairline-strong shadow-inner text-[15px] leading-relaxed">
                            (주)캐모릭스(이하 &quot;회사&quot;)는 이용자의 개인정보를 매우 소중하게 생각하며, 「개인정보 보호법」 등 관련 법령에 따라 이용자의 개인정보를 보호하고 이와 관련된 고충을 신속하고 원활하게 처리할 수 있도록 다음과 같이 개인정보처리방침을 수립·공개합니다.
                        </div>

                        <h2 className="text-xl font-semibold text-ink mb-4 mt-8 first:mt-0 tracking-[-0.5px]">제1조 (개인정보의 처리 목적)</h2>
                        <p className="mb-4 leading-relaxed">
                            회사는 다음의 목적을 위하여 최소한의 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며, 이용 목적이 변경되는 경우에는 「개인정보 보호법」 제18조에 따라 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.
                        </p>
                        <ul className="list-disc pl-5 mb-6 space-y-2 leading-relaxed">
                            <li><strong className="text-ink">AI 운세 결과 생성 및 제공:</strong> 이용자가 입력한 정보(성별, 생년월일, 출생시간 등)를 기반으로 맞춤형 인공지능 운세 결과 도출 및 커스텀 카드 합성</li>
                            <li><strong className="text-ink">서비스 안정화 및 고충 처리:</strong> 이용자 문의 사항 처리, 기술적 오류 분석, 서비스 품질 개선</li>
                        </ul>

                        <h2 className="text-xl font-semibold text-ink mb-4 mt-8 tracking-[-0.5px]">제2조 (처리하는 개인정보의 항목)</h2>
                        <p className="mb-4 leading-relaxed">
                            회사는 서비스 제공을 위해 아래와 같은 개인정보 항목을 수집합니다.
                        </p>
                        <ol className="list-decimal pl-5 mb-6 space-y-2 leading-relaxed">
                            <li>
                                <strong className="text-ink">수집 항목:</strong> 성별, 생년월일(음양력 구분), 출생시간, 촬영된 안면 이미지(키오스크 체험 시 실시간 그래픽 합성 목적으로만 사용되며 저장되지 않음)
                            </li>
                            <li>
                                <strong className="text-ink">서비스 이용과정에서 생성되는 정보:</strong> 접속 로그, 쿠키, 기기 정보, 서비스 이용 기록
                            </li>
                        </ol>

                        <h2 className="text-xl font-semibold text-ink mb-4 mt-8 tracking-[-0.5px]">제3조 (개인정보의 보유 및 이용 기간)</h2>
                        <p className="mb-4 leading-relaxed">
                            회사는 법령에 따른 개인정보 보유·이용기간 또는 이용자로부터 개인정보 수집 시에 동의받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.
                        </p>
                        <ul className="list-disc pl-5 mb-6 space-y-2 leading-relaxed">
                            <li>
                                <strong className="text-ink">운세 분석 입력 데이터:</strong> <strong className="text-primary">원칙적으로 저장하지 않으며</strong>, 실시간 분석 및 수집형 카드 인쇄 즉시 시스템 메모리에서 영구히 삭제됩니다.
                            </li>
                            <li>
                                <strong className="text-ink">마케팅 통계 데이터 (비식별화 정보):</strong> 통계 분석을 위해 비식별 처리된 연령대 및 성별 통계는 서비스 개선을 위해 보관될 수 있습니다.
                            </li>
                        </ul>

                        <h2 className="text-xl font-semibold text-ink mb-4 mt-8 tracking-[-0.5px]">제4조 (개인정보의 파기절차 및 파기방법)</h2>
                        <p className="mb-4 leading-relaxed">
                            회사는 개인정보 보유기간의 경과, 처리목적 달성 등 개인정보가 불필요하게 되었을 때에는 지체 없이 해당 개인정보를 파기합니다.
                        </p>
                        <ul className="list-disc pl-5 mb-6 space-y-2 leading-relaxed">
                            <li><strong className="text-ink">파기절차:</strong> 목적이 달성된 정보는 안전하게 메모리 및 스토리지에서 삭제합니다.</li>
                            <li><strong className="text-ink">파기방법:</strong> 전자적 파일 형태의 정보는 기록을 재생할 수 없는 기술적 방법을 사용하여 완전히 파기하며, 종이로 출력된 개인정보(인쇄 불량 카드 등)는 분쇄기로 분쇄하거나 소각하여 파기합니다.</li>
                        </ul>

                        <h2 className="text-xl font-semibold text-ink mb-4 mt-8 tracking-[-0.5px]">제5조 (개인정보의 안전성 확보조치)</h2>
                        <p className="mb-4 leading-relaxed">
                            회사는 개인정보의 안전성 확보를 위해 다음과 같은 조치를 취하고 있습니다.
                        </p>
                        <ul className="list-disc pl-5 mb-6 space-y-2 leading-relaxed">
                            <li><strong className="text-ink">기술적 조치:</strong> 개인정보의 암호화 전송(HTTPS 적용), 침입차단시스템 운영, 백신 프로그램 설치 및 실시간 감시</li>
                            <li><strong className="text-ink">관리적 조치:</strong> 개인정보 취급 직원의 최소화 및 정기 보안 교육 실시</li>
                            <li><strong className="text-ink">물리적 조치:</strong> 서버룸 및 장비 보관 구역의 출입 통제</li>
                        </ul>

                        <h2 className="text-xl font-semibold text-ink mb-4 mt-8 tracking-[-0.5px]">제6조 (이용자 및 법정대리인의 권리와 그 행사방법)</h2>
                        <ol className="list-decimal pl-5 mb-6 space-y-2 leading-relaxed">
                            <li>이용자는 회사에 대해 언제든지 개인정보 열람·정정·삭제·처리정지 요구 등의 권리를 행사할 수 있습니다.</li>
                            <li>권리 행사는 회사에 대해 서면, 전자우편 등을 통하여 하실 수 있으며 회사는 이에 대해 지체 없이 조치하겠습니다.</li>
                            <li>만 14세 미만 아동의 개인정보 처리가 필요한 경우 법정대리인의 동의를 득한 후 수집 및 이용합니다.</li>
                        </ol>

                        <h2 className="text-xl font-semibold text-ink mb-4 mt-8 tracking-[-0.5px]">제7조 (개인정보 보호책임자)</h2>
                        <p className="mb-4 leading-relaxed">
                            회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 이용자의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.
                        </p>
                        <div className="bg-surface-2 p-6 rounded-xl border border-hairline-strong mb-6 font-mono text-[14px] text-ink-muted shadow-inner space-y-2">
                            <p><strong className="text-primary">[개인정보 보호책임자]</strong></p>
                            <p>성명: 정재민</p>
                            <p>직책: 대표이사</p>
                            <p>연락처: support@camorix.com</p>
                        </div>

                        <h2 className="text-xl font-semibold text-ink mb-4 mt-8 tracking-[-0.5px]">제8조 (개인정보처리방침의 변경)</h2>
                        <p className="mb-6 leading-relaxed">
                            본 개인정보처리방침은 시행일로부터 적용되며, 법령 및 방침에 따른 변경내용의 추가, 삭제 및 정정이 있는 경우에는 변경사항의 시행 7일 전부터 공지사항을 통해 고지할 것입니다.
                        </p>

                        <hr className="my-8 border-hairline" />

                        <div className="flex flex-col md:flex-row justify-between text-sm text-ink-subtle">
                            <div>
                                <p className="font-semibold text-ink-muted mb-1">(주)캐모릭스</p>
                                <p>대표자: 정재민</p>
                                <p>주소: 강원특별자치도 춘천시 한림대학길 1 학생생활관 8관 Station C Core Office 4</p>
                            </div>
                            <div className="mt-4 md:mt-0 text-right">
                                <p className="font-semibold text-ink-muted mb-1">부칙</p>
                                <p>시행일자: 2026년 2월 10일</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
}
