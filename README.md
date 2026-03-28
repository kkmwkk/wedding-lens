# 💍 WeddingLens (웨딩렌즈)

**네이버 블로그 후기 데이터 기반, AI 웨딩홀 감성 분석 및 비교 플랫폼**

WeddingLens는 전국(현재 영등포구, 신도림, 구로 중점)의 수많은 웨딩홀 정보 중, **'진짜 사용자 후기'**에 기반한 객관적인 인사이트를 예비 부부에게 제공하기 위해 시작된 프로젝트입니다. 

'오늘의집'처럼 직관적이고 깔끔한 UI와 '호갱노노'처럼 빈틈없는 실질적 데이터를 지향합니다. 웨딩홀의 실제 '밥 맛', '주차 헬 상태', '보증 인원', '실제 견적 수준' 등을 네이버 블로그 후기 데이터를 요약한 AI 분석 기반으로 한눈에 비교할 수 있습니다.

---

## ✨ 핵심 기능

- **🗺️ 위치 기반 맵 뷰 (Map-Centric Interface)**
  - Leaflet 라이브러리를 활용한 인터랙티브 지도 렌더링.
  - 지도 위 지역별/웨딩홀별 마커 클릭 시 즉각적인 정보 확인 (식대, 주차, 대관료 등).
- **📊 AI 기반 감성 분석 정보 시각화 (Radar Chart & Summary)**
  - 블로그 후기들을 AI로 분석해 도출한 5개 카테고리(식사, 주차, 가격, 홀 분위기, 교통) 점수를 방사형(Radar) 차트로 시각화.
  - 카테고리별 장단점 요약 리포트 제공.
- **⚖️ 다중 웨딩홀 인사이트 비교 (Comparison Tool)**
  - 후보에 올린 웨딩홀(최대 3개)의 점수 차트를 겹쳐 보며 한눈에 강·약점을 파악.
  - 일치하는 스펙(최소 보증 인원, 식사 형태, 역단위 위치 등)을 표로 나란히 놓고 비교 가능.
- **🛠️ 상세 필터링 (Detailed Filtering)**
  - 원하는 식사 유형 (뷔페, 한상차림 등), 예상 대관료 예산 필터링, 보증 인원 등 개인 맞춤형 서치 지원.

---

## 💻 기술 스택 (Frontend Prototype)

- **Framework:** Next.js (Page Router)
- **Styling:** Tailwind CSS (v3), Custom CSS Variables (베이지/크림/골드/로즈 톤)
- **Map Integration:** Leaflet (`react-leaflet`, `leaflet`)
- **Data Visualization:** Canvas API (`react-chartjs-2`, `chart.js`)

> *참고: 현재 버전은 프론트엔드 UI/UX 중심의 프로토타입으로, 모든 웨딩홀 및 블로그 감성 리뷰 점수 데이터는 정적 Mock 데이터를 통해 브라우저에서 렌더링됩니다.*

---

## 🚀 로컬 환경 실행 방법 (Getting Started)

프로젝트를 로컬 환경에서 실행하려면 Node.js (권장 v18 이상 호환 환경)가 필요합니다.

\`\`\`bash
# 1. 패키지 설치
npm install

# 2. 개발 서버 실행
npm run dev
\`\`\`

브라우저에서 [http://localhost:3000](http://localhost:3000) 로 접속하여 결과를 확인합니다.

---

## 📋 향후 진행 일정 (Next Steps)

1. **Back-end API Server:** Spring Boot 기반 REST API 구축
2. **Database System:** PostgreSQL 스키마 모델 설계 및 구축 (`VENUE`, `REVIEW`, `VENUE_SCORE` 등 연동)
3. **Data Pipeline:** 네이버 웹 검색 API와 OpenAI / Claude LLM 모델을 파이프라인으로 연결하여 리뷰 데이터 및 감성분석 자동 수집 시스템 완성.
