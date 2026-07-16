import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function OunseTermsPage() {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            {/* Header */}
            <Header />

            {/* Main Content */}
            <main className="flex-grow pt-24 pb-20 md:pt-32 md:pb-24">
                <div className="container-constrained max-w-4xl">
                    <div className="mb-12 text-center">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            오운세 서비스 이용약관
                        </h1>
                        <p className="text-lg text-gray-600">
                            (주)캐모릭스가 제공하는 AI 운세 서비스 이용약관입니다.
                        </p>
                    </div>

                    <div className="text-gray-700 bg-gray-50 p-8 md:p-12 rounded-2xl border border-gray-100 shadow-sm">

                        <div className="mb-8 p-4 bg-blue-50 text-blue-800 rounded-lg text-sm">
                            <strong>[약관의 개요]</strong><br />
                            본 약관은 회원님(이하 &quot;이용자&quot;)과 (주)캐모릭스(이하 &quot;회사&quot;) 간의 서비스 이용에 관한 권리와 의무를 규정하는 계약서입니다.<br />
                            회사는 본 약관을 통해 이용자에게 공정하고 투명한 서비스를 제공함을 약속드립니다.
                        </div>

                        <h2 className="text-xl font-bold text-gray-900 mb-4 mt-8 first:mt-0">제1조 (목적)</h2>
                        <p className="mb-6 leading-relaxed">
                            본 약관은 (주)캐모릭스(이하 &quot;회사&quot;)가 운영하는 AI 기반 운세 콘텐츠 서비스 &quot;오운세&quot;(이하 &quot;서비스&quot;)를 이용함에 있어 회사와 이용자의 권리, 의무 및 책임사항, 기타 필요한 사항을 규정함을 목적으로 합니다.
                        </p>

                        <h2 className="text-xl font-bold text-gray-900 mb-4 mt-8">제2조 (용어의 정의)</h2>
                        <ol className="list-decimal pl-5 mb-6 space-y-2 leading-relaxed">
                            <li>&quot;서비스&quot;란 회사가 이용자에게 제공하는 AI 기반 운세 분석 및 관련 콘텐츠 서비스를 의미합니다.</li>
                            <li>&quot;이용자&quot;란 본 약관에 따라 회사가 제공하는 서비스를 이용하는 자를 말합니다.</li>
                            <li>&quot;콘텐츠&quot;란 서비스 이용 과정에서 생성되거나 제공되는 텍스트, 이미지, 영상 등의 모든 정보를 의미합니다.</li>
                        </ol>

                        <h2 className="text-xl font-bold text-gray-900 mb-4 mt-8">제3조 (약관의 효력 및 변경)</h2>
                        <ol className="list-decimal pl-5 mb-6 space-y-2 leading-relaxed">
                            <li>회사는 본 약관의 내용을 이용자가 쉽게 확인할 수 있도록 서비스 화면에 게시합니다.</li>
                            <li>회사는 「약관의 규제에 관한 법률」, 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」 등 관련 법령을 위배하지 않는 범위에서 본 약관을 개정할 수 있습니다.</li>
                            <li>회사가 약관을 개정할 경우에는 적용일자 및 개정사유를 명시하여 현행약관과 함께 서비스 내에 공지합니다.</li>
                        </ol>

                        <h2 className="text-xl font-bold text-gray-900 mb-4 mt-8">제4조 (서비스의 제공 및 변경)</h2>
                        <ol className="list-decimal pl-5 mb-6 space-y-2 leading-relaxed">
                            <li>회사는 이용자에게 입력된 정보(생년월일 등)를 바탕으로 AI 알고리즘을 활용한 운세 풀이 콘텐츠를 제공합니다.</li>
                            <li>본 서비스는 기본적으로 <strong>무료</strong>로 제공되며, 원활한 운영을 위해 서비스 내에 광고가 게재될 수 있습니다.</li>
                            <li>회사는 기술적 사양의 변경이나 운영상의 필요에 따라 제공하는 서비스의 내용을 변경할 수 있으며, 이 경우 변경 내용을 사전에 공지합니다.</li>
                        </ol>

                        <h2 className="text-xl font-bold text-gray-900 mb-4 mt-8">제5조 (면책 및 고지사항)</h2>
                        <div className="bg-red-50 p-4 rounded-lg mb-6 text-red-900 border border-red-100">
                            <strong>[중요] 서비스의 성격 및 책임 제한</strong>
                            <ul className="list-disc pl-5 mt-2 space-y-1 text-sm">
                                <li>본 서비스가 제공하는 운세 결과는 AI 알고리즘에 의한 확률적, 통계적 분석 결과 또는 생성형 내용으로, <strong>과학적 근거를 보증하지 않습니다.</strong></li>
                                <li>제공된 정보는 오락 및 참고용으로만 활용되어야 하며, 이를 근거로 한 이용자의 결정(투자, 의학적 판단, 법률적 행위 등)에 대하여 회사는 책임을 지지 않습니다.</li>
                            </ul>
                        </div>
                        <ol className="list-decimal pl-5 mb-6 space-y-2 leading-relaxed">
                            <li>회사는 천재지변, 시스템 장애, 제3자의 공격 등 불가항력적인 사유로 인해 서비스를 제공할 수 없는 경우에는 서비스 제공에 대한 책임이 면제됩니다.</li>
                            <li>회사는 이용자의 귀책사유로 인한 서비스 이용의 장애에 대하여는 책임을 지지 않습니다.</li>
                        </ol>

                        <h2 className="text-xl font-bold text-gray-900 mb-4 mt-8">제6조 (이용자의 의무)</h2>
                        <p className="mb-2 leading-relaxed">이용자는 다음 각 호의 행위를 하여서는 안 됩니다.</p>
                        <ol className="list-decimal pl-5 mb-6 space-y-2 leading-relaxed">
                            <li>타인의 정보를 도용하거나 허위 내용을 입력하는 행위</li>
                            <li>회사의 저작권, 제3자의 저작권 등 지식재산권을 침해하는 행위</li>
                            <li>서비스의 운영을 고의로 방해하거나 시스템에 무단 접근하는 행위</li>
                            <li>기타 관계 법령에 위배되거나 사회상규에 반하는 행위</li>
                        </ol>

                        <h2 className="text-xl font-bold text-gray-900 mb-4 mt-8">제7조 (저작권의 귀속 및 이용)</h2>
                        <ol className="list-decimal pl-5 mb-6 space-y-2 leading-relaxed">
                            <li>회사가 작성한 저작물에 대한 저작권 및 기타 지식재산권은 회사에 귀속됩니다.</li>
                            <li>이용자는 서비스를 이용함으로써 얻은 정보를 회사의 사전 승낙 없이 복제, 송신, 출판, 배포, 방송 기타 방법에 의하여 영리목적으로 이용하거나 제3자에게 이용하게 하여서는 안 됩니다.</li>
                        </ol>

                        <h2 className="text-xl font-bold text-gray-900 mb-4 mt-8">제8조 (분쟁의 해결)</h2>
                        <ol className="list-decimal pl-5 mb-6 space-y-2 leading-relaxed">
                            <li>회사와 이용자는 서비스 이용과 관련하여 분쟁이 발생한 경우, 이를 원만하게 해결하기 위해 성실히 협의합니다.</li>
                            <li>협의가 이루어지지 않아 소송이 제기될 경우, 회사의 본점 소재지를 관할하는 법원을 전속 관할법원으로 합니다. 단, 이용자의 주소 또는 거소가 명확하지 않은 경우에는 민사소송법에 따릅니다.</li>
                        </ol>

                        <hr className="my-8 border-gray-200" />

                        <div className="flex flex-col md:flex-row justify-between text-sm text-gray-500">
                            <div>
                                <p className="font-bold text-gray-700 mb-1">(주)캐모릭스</p>
                                <p>대표자: 정재민</p>
                                <p>문의: support@camorix.com</p>
                            </div>
                            <div className="mt-4 md:mt-0 text-right">
                                <p className="font-bold text-gray-700 mb-1">부칙</p>
                                <p>공고일자: 2026년 2월 10일</p>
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
