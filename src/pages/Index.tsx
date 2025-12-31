import Header from "@/components/Header";
import ChatbotButton from "@/components/ChatbotButton";
import PersonaCard from "@/components/PersonaCard";
import FinancialConcerns from "@/components/FinancialConcerns";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import personaImage from "@/assets/persona-couple.jpeg";
const Index = () => {
  const personaSectionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
          }
        });
      },
      {
        threshold: 0.1,
      },
    );
    const elements = document.querySelectorAll(".scroll-animate");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  const husbandData = {
    name: "김영수",
    role: "남편",
    age: 68,
    birthYear: 1957,
    occupation: "중견기업 정년퇴직",
    lifestyle: ["은퇴 후 연금 소득이 주요 소득원", "당뇨 등으로 정기적 병원 진료", "여행 등 여가생활 선호"],
    economicMindset: ["안정적인 수입 선호", "위험한 투자 회피"],
  };
  const wifeData = {
    name: "이순자",
    role: "아내",
    age: 66,
    birthYear: 1959,
    occupation: "전업주부",
    lifestyle: ["요리 클래스 등 취미 생활 희망", "예금, 저축 위주 재테크", "자녀에게 경제적 지원 희망"],
    economicMindset: ["가계부 작성 습관화", "저축과 절약 중시"],
  };
  const concerns = [
    "연금 외 추가 수입원이 부족",
    "의료비 등 예상치 못한 지출에 대해 걱정",
    "자녀에게 부담주지 않고 독립적인 노후 생활 선호",
    "주택 판매보다 자녀들에게 상속 희망",
  ];
  return (
    <div className="min-h-screen bg-background">
      <Header hideOnTop />

      {/* Hero Section - Full Screen */}
      <section className="relative h-screen overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img src={personaImage} alt="김영수·이순자 부부" className="w-full h-full object-cover" />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-kb-navy/90 via-kb-navy/70 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative h-full container mx-auto px-6 flex items-center">
          <div className="max-w-xl text-white">
            <p className="text-kb-yellow font-medium mb-3 tracking-wide animate-fade-in">KB금융그룹</p>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-medium mb-6 leading-tight animate-fade-in"
              style={{
                animationDelay: "0.1s",
              }}
            >
              수고한 인생의 다음 장
            </h1>
            <p
              className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed animate-fade-in"
              style={{
                animationDelay: "0.2s",
              }}
            >
              은퇴 후 안정적인 노후를 준비하는
              <br />
              <span className="text-kb-yellow font-medium">김영수·이순자</span> 부부의 이야기
            </p>
            <Button
              asChild
              size="lg"
              className="bg-kb-yellow hover:bg-kb-yellow-hover text-foreground font-medium px-8 animate-fade-in"
              style={{
                animationDelay: "0.3s",
              }}
            >
              <Link to="/solutions">맞춤 솔루션 확인하기</Link>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/70 animate-bounce">
          <span className="text-sm mb-2">스크롤</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Persona Section */}
      <section ref={personaSectionRef} className="bg-secondary py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 scroll-animate opacity-0 translate-y-8 transition-all duration-700 ease-out">
            <h2 className="text-3xl font-medium text-foreground mb-3">고객님의 이야기</h2>
            <p className="text-muted-foreground">은퇴 후, 두 분의 일상을 안정적으로 이어가고 싶은 분들께</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
            <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 ease-out delay-100">
              <PersonaCard {...husbandData} />
            </div>
            <div className="scroll-animate opacity-0 translate-y-8 transition-all duration-700 ease-out delay-200">
              <PersonaCard {...wifeData} />
            </div>
          </div>

          <div className="max-w-4xl mx-auto scroll-animate opacity-0 translate-y-8 transition-all duration-700 ease-out delay-300">
            <FinancialConcerns concerns={concerns} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-kb-beige py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-medium text-foreground mb-4">김영수, 이순자 부부를 위한 맞춤 솔루션</h2>
          <p className="text-kb-yellow mb-8 text-lg">
            KB 금융그룹은 안정적이고 편안한 노후를 위해 최적화된 금융 상품을 제공합니다
          </p>
          <Button asChild size="lg" className="bg-kb-yellow hover:bg-kb-yellow-hover text-foreground font-medium px-8">
            <Link to="/solutions">추천 상품 확인하기</Link>
          </Button>
        </div>
      </section>

      <ChatbotButton />
    </div>
  );
};
export default Index;
