import { useState } from "react";
import Header from "@/components/Header";
import ChatbotButton from "@/components/ChatbotButton";
import SolutionCard from "@/components/SolutionCard";
import { Button } from "@/components/ui/button";
import { TrendingUp, Shield, Home, ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import solutionsImage from "@/assets/solutions-couple.jpeg";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const Solutions = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const solutions = [
    {
      tag: "정기 배당 추구",
      tagVariant: "outline" as const,
      icon: <Home className="w-6 h-6 text-kb-yellow" />,
      title: "RISE 밸류업위클리고정커버드콜",
      provider: "KB자산운용",
      description: "매달 정기적인 현금 흐름을 기대할 수 있는 월배당 ETF",
      features: ["월 단위 분배금 지급 구조", "배당 + 커버드콜 옵션 프리미엄 기반 수익", "주식처럼 자유로운 매매 가능"],
      additionalLabel: "가입 대상",
      additionalValue: "예·적금 중심 자산에 투자형 수입원을 더하고 싶은 고객 (연령 제한 없음)",
      buttonText: "상품 페이지로 이동",
      buttonVariant: "outline" as const,
      linkTo: "https://www.riseetf.co.kr/prod/finderDetail/44J2",
    },
    {
      tag: "안정성 최고",
      tagVariant: "outline" as const,
      icon: <Shield className="w-6 h-6 text-kb-yellow" />,
      title: "KB골든라이프케어 간병보험",
      provider: "KB손해보험",
      description: "치매 진단부터 고가 치료와 간병까지, 노후 의료·돌봄 비용 부담을 단계적으로 줄여주는 체증형 간병보험",
      features: [
        "높아지는 간병비용에 대한 체증형 보장",
        "진단부터 치료, 돌봄까지 전영역 보장",
        "보험료 갱신주기 최장 20년으로 부담 완화",
      ],
      additionalLabel: "가입 연령",
      additionalValue: "30~70세 / 만기 90세, 100세 중 선택",
      buttonText: "상품 페이지로 이동",
      buttonVariant: "outline" as const,
      linkTo: "https://platform-insure.co.kr/healthplus/",
      isExternal: true,
    },
    {
      tag: "추천 1순위",
      tagVariant: "primary" as const,
      icon: <TrendingUp className="w-6 h-6 text-kb-yellow" />,
      title: "K-시니어 브릿지",
      provider: "KB금융그룹",
      description: "주택 자산의 일부를 현금으로 바꾸어 생활비로 활용하는 주택연금 상품",
      features: [
        "주택 지분 일부 활용 가능(5~10%)",
        "일시, 분할 수령 방식 선택 가능",
        "전체 지분 주택연금 상품 전환 시 혜택 제공",
      ],
      additionalLabel: "연계 상품",
      additionalValue: "KB-K 시니어 브릿지 카드 활용 시 최고 3% 적립 및 생활 관련 서비스 제공",
      buttonText: "상세 정보 보기",
      buttonVariant: "primary" as const,
      linkTo: "/product-detail",
    },
  ];

  const benefits = [
    {
      title: "안정적 수입",
      description: "연금 외 추가 소득원을 확보해 노후 생활비를 안정적으로 관리할 수 있습니다",
    },
    {
      title: "위험 관리",
      description: "의료비·간병비 보험을 통해 예상치 못한 지출로부터 소중한 자산을 보호합니다",
    },
    {
      title: "포트폴리오 세분화",
      description: "기존 자산군과 구분되는 현금흐름을 추가해 포트폴리오 구조를 다각화합니다",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section with Background Image */}
      <section
        className="relative py-24 md:py-32"
        style={{
          backgroundImage: `url(${solutionsImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-foreground/60" />

        <div className="container mx-auto px-6 text-center relative z-10">
          <span className="inline-block px-4 py-2 bg-kb-yellow text-foreground rounded-full text-sm font-medium mb-4">
            김영수·이순자 부부 맞춤 추천
          </span>
          <h1 className="text-4xl md:text-5xl font-medium text-white mb-4">
            안정적인 노후를 위한
            <br />
            <span className="text-kb-yellow">3가지 금융 솔루션</span>
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            은퇴 후 생활 <span className="text-kb-yellow font-medium">안정성</span>과{" "}
            <span className="text-kb-yellow font-medium">자산 보호</span>를 최우선으로 설계된 상품입니다
          </p>
        </div>
      </section>

      {/* Solutions Cards */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {solutions.map((solution, index) => (
              <SolutionCard key={index} {...solution} />
            ))}
          </div>
        </div>
      </section>

      {/* Why These Products Section */}
      <section className="bg-kb-beige py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-medium text-foreground text-center mb-12">왜 이 상품들을 추천하나요?</h2>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-6 text-center">
                <h3 className="text-xl font-medium text-kb-yellow mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-medium text-foreground mb-4">더 자세한 상담이 필요하신가요?</h2>
          <p className="text-muted-foreground mb-8">KB 금융그룹 시니어 전문 상담사가 맞춤 상담을 제공해드립니다</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-kb-yellow hover:bg-kb-yellow-hover text-foreground font-medium px-8">
              <Link to="/product-detail">1순위 상품 자세히 보기</Link>
            </Button>
            <Button
              variant="outline"
              className="border-border text-foreground hover:bg-muted px-8"
              onClick={() => setIsDialogOpen(true)}
            >
              <Phone className="w-4 h-4 mr-2" />
              전화 상담 신청
            </Button>
          </div>
        </div>
      </section>

      {/* Phone Consultation Alert Dialog */}
      <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-kb-yellow" />
              전화 상담 안내
            </AlertDialogTitle>
            <AlertDialogDescription className="text-left space-y-3">
              <p>KB 금융그룹 시니어 전문 상담센터로 연락해주세요.</p>
              <div className="bg-kb-yellow-light p-4 rounded-lg">
                <p className="text-2xl font-medium text-foreground">1588-9999</p>
                <p className="text-sm text-muted-foreground mt-1">
                  상담 시간: 평일 09:00 - 18:00 (토요일 09:00 - 13:00)
                </p>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>닫기</AlertDialogCancel>
            <AlertDialogAction asChild>
              <a href="tel:1588-9999" className="bg-kb-yellow hover:bg-kb-yellow-hover text-foreground">
                바로 전화하기
              </a>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <ChatbotButton />
    </div>
  );
};

export default Solutions;
