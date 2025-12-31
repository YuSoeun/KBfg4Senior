# KB 부부안심 솔루션: 우리 둘의 두 번째 서약 👫

> **"자산의 100%가 아닌, 10%의 유동화로 시작하는 새로운 노후"**
> 2025 KB금융그룹 신입사원 연수 프로젝트 (4-Hour Sprint)

## 💡 기획 배경 (Problem Statement)

많은 은퇴 부부들이 **'부동산 감옥(Asset Rich, Cash Poor)'** 현상을 겪고 있습니다.

* **문제:** 수도권에 고가의 아파트를 소유하고 있음에도 불구하고, 실제 가용 현금이 부족하여 삶의 질이 저하됨.
* **심리적 장벽:** 주택 전체를 담보로 잡히는 기존 주택연금에 대한 거부감과 자녀 상속에 대한 미련.
* **해결책:** '**K-시니어 브릿지 지분 신탁**'을 통해 주택 지분의 일부(10%~20%)만 선택적으로 유동화하여, 현금 흐름과 상속권 보호라는 두 마리 토끼를 잡는 혁신적 모델 제안.

## 📸 스크린샷

| 메인 페이지 | 솔루션 페이지 | 상품 상세 페이지 |
|:---:|:---:|:---:|
| ![메인](screenshots/mainPage.gif) | ![솔루션](screenshots/solutionsPage.gif) | ![상품상세](screenshots/productDetailPage.gif) |

## ✨ 주요 기능 및 핵심 로직

### 1. 페르소나 맞춤형 UX (Empathy-Driven Design)

* **김영수 & 이순자 부부 스토리:** 단순 상품 나열이 아닌, 사용자가 자신의 상황을 투영할 수 있는 페르소나 카드 배치.
* **심리적 안심 제공:** "내 집을 팔지 않아도 된다"는 메시지를 최우선으로 전달.

### 2. 혁신적 금융 솔루션 (Core Offerings)

* **K-시니어 브릿지 지분 신탁 (New Concept):**
* 주택 지분 10% 단위 소액 유동화.
* **지급 계수 시스템:** 유동화 비율이 높을수록 우대 가산점(Bonus)을 부여하여 자산 규모별 혜택 차별화.


* **KB Star 주택연금 연계:** 소액 유동화 경험 후 전체 연금으로 전환 시 금리 우대 및 감정평가비 면제 혜택 제공.

### 3. 시니어 특화 인터페이스 (Senior-Friendly UX)

* **가독성 극대화:** 기본 폰트 크기 확대 및 고대비(High-Contrast) 컬러 적용.
* **직관적 네비게이션:** 복잡한 메뉴 대신 '큰 버튼'과 '직관적 아이콘' 중심의 UI 구성.
* **실시간 지원:** 조작이 서툰 사용자를 위해 화면 하단에 'KB 시너지 큐레이터' 챗봇 상시 노출.

## 🛠️ 기술 스택 및 구현 디테일

* **UI Framework:** `shadcn/ui`를 활용하여 KB금융그룹의 신뢰감을 주는 정갈한 UI 컴포넌트 구축.
* **State Management:** `React Router DOM`을 이용한 페이지 간 유기적인 페르소나 데이터 흐름 구현.
* **Performance:** `Vite`를 통한 빠른 번들링과 `Intersection Observer API`를 활용한 스크롤 애니메이션 최적화.

## 📈 상품 메커니즘 (Business Logic)

| 유동화 비율 | 혜택 등급 | 주요 추천 용도 | 가산 혜택 (Bonus) |
| --- | --- | --- | --- |
| **10%** | Basic | 정기 건강검진, 부부 동반 여행 | 기본 |
| **25%** | Active | 크루즈 여행, 자녀 결혼 지원 | +0.3%p |
| **50%** | Golden | 노후 대비 포트폴리오 재구성 | +1.0%p (최대) |

## 📁 프로젝트 구조

```text
src/
├── assets/          # KB 전용 폰트(KBFGText) 및 로고 리소스
├── components/      
│   ├── layout/      # Header, Footer, Page Transition
│   ├── sections/    # Persona, ProductCards, FAQ
│   └── ui/          # Accessible UI Components (Radix UI)
├── pages/           
│   ├── Index.tsx        # 랜딩: 공감대 형성 및 페르소나 소개
│   ├── Solutions.tsx    # 큐레이션: 3대 맞춤 솔루션 카드
│   └── ProductDetail.tsx # 상세: 신규 신탁 상품 심층 안내
└── lib/             # 유동화 수령액 산출 로직 및 유틸리티

```

## 👥 팀원 및 역할

* **[YuSoeun](https://github.com/YuSoeun)**: PM, UI/UX 설계, 상품 상세 로직 구현
* **[yjs96](https://github.com/yjs96)**: Frontend 개발, 컴포넌트 아키텍처 설계

---

## 💡 개발 회고 (Lessons Learned)

* **AI-Driven Development:** `Lovable.dev`를 활용하여 짧은 시간(4시간) 안에 고도화된 UI와 비즈니스 로직을 동시 구현하는 기민한 개발 방식 경험.
* **시니어 비즈니스 이해:** 단순 금융 기술보다 시니어 사용자의 '심리적 거부감 해소'가 서비스의 핵심 성공 요인임을 파악.

---

<p align="center">
<b>본 프로젝트는 2025 KB금융그룹 신입사원 연수의 일환으로 제작된 기술 데모입니다.</b>
</p>