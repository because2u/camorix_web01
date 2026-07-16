export interface NewsItem {
  id: string;
  category: string;
  date: string;
  title: string;
  desc: string;
  imgUrl: string;
  tags: string[];
  externalUrl: string;
}

export const newsData: NewsItem[] = [
  {
    id: '3',
    category: "Media",
    date: "2026.03.19",
    title: "한림대학교, 에듀테크 협의체 기술 교류회 개최",
    desc: "한림대학교가 개최한 「한림 에듀테크 협의체 기술 교류회」에 캐모릭스(정재민 대표)가 참여하여 AI 교육 솔루션 개발 현황을 공유했습니다. 특히 오프라인 강의 분석 통합 시스템 등 고등교육 혁신을 위한 AI 솔루션 기술을 선보이며 산학 협력의 성과를 인정받았습니다.",
    imgUrl: "/news_hallym.png",
    tags: ["에듀테크", "한림대학교", "기술교류회", "AI교육"],
    externalUrl: "https://www.kyosu.net/news/articleView.html?idxno=201264"
  },
  {
    id: '1',
    category: "Award",
    date: "2025.09.16",
    title: "한림대학교 SW중심대학사업단, 과학기술정보통신부 장관상 수상",
    desc: "과학기술정보통신부가 주최하고 정보통신기획평가원이 주관한 ‘2025년 ICT 스마트 디바이스 전국 공모전’에서 「비디오다본다(현 CAMORIX)」팀이 일반부문 대상인 ‘과학기술정보통신부 장관상’을 수상했습니다.",
    imgUrl: "/award_minister.jpg",
    tags: ["과학기술정보통신부", "대상", "장관상"],
    externalUrl: "https://www.etnews.com/20250916000430"
  },
  {
    id: '2',
    category: "Startup",
    date: "2025.06.10",
    title: "창업동아리 VIDA, 강원 창업 탄탄대로 아이디어 경진대회 대상",
    desc: "강원 창업 탄탄대로 아이디어 경진대회에서 창업동아리 VIDA팀이 대상을 수상하며 강원도 대표로 선정되었습니다. AI와 LLM 기술을 결합한 환자 안전 관리 시스템의 혁신성을 인정받았습니다.",
    imgUrl: "/award_group.jpg",
    tags: ["창업경진대회", "강원대표", "VIDA"],
    externalUrl: "https://news.mtn.co.kr/news-detail/2025061017164453108"
  }
];
