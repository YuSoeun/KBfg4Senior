import React, { useState } from "react";
import Header from "@/components/Header";
import ChatbotButton from "@/components/ChatbotButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Phone, FileText, Check, AlertCircle } from "lucide-react";

const ProductDetail = () => {
  const [isPhoneDialogOpen, setIsPhoneDialogOpen] = useState(false);

  const productSpecs = [
    { label: "유동화 비율", value: "최저 10%에서 최대 50% (5% 단위 구간)", highlight: true },
    { label: "수령액 산출", value: "주택 감정가 × 선택 지분율 × 지급 계수", highlight: false },
    { label: "연계카드", value: "KB K-시니어 브릿지 카드", highlight: true },
    { label: "수령방법", value: "일시 수령과 분할 수령 중 선택 가능", highlight: false },
  ];

  const benefitCards = [
    {
      icon: <Check className="w-5 h-5 text-kb-yellow" />,
      title: "유연한 지분 구성 방식",
      description:
        "집 전체를 담보로 잡는 주택연금과 달리, 집 지분의 5~10%만 은행에 신탁하고 그만큼의 현금을 일시금 또는 분할로 수령받을 수 있습니다.",
    },
    {
      icon: <Check className="w-5 h-5 text-kb-yellow" />,
      title: "카드 연계",
      description:
        "연금 수령분을 ‘KB K-시니어 브릿지 카드’를 통해 결제할 경우 연회비 면제 부터 레저, 생활과 관련된 부분에서 다양한 서비스를 제공 받으실 수 있습니다.",
    },
    {
      icon: <Check className="w-5 h-5 text-kb-yellow" />,
      title: "지급 방법 선택 가능",
      description:
        "일시금 수령과 분할 수령 방식 중에서 선택 가능합니다. 한번에 큰 목돈이 필요하다면 일시금 수령을, 매달 안정적인 현금 흐름이 필요하다면 분할 수령이 가능합니다. 전환시 연금 우대 가산 금리 제공, 기주택에 대한 감정평가비 무료 그리고, 상속 컨설팅 서비스도 제공 받을 수 있습니다.",
    },
    {
      icon: <Check className="w-5 h-5 text-kb-yellow" />,
      title: "전체 주택연금으로 전환 시의 혜택",
      description:
        "일부 지분 주택연금 상품에서 전체 지분을 담보로 한 주택연금으로 전환할 경우 다양한 혜택이 제공됩니다.",
    },
  ];

  const faqs = [
    {
      question: "부부 공동 카드가 가능한가요?",
      answer: "가족 카드 (배우자 1인) 발급하여 공동 사용 가능합니다.",
    },
    {
      question: "일시금 수령 시 주택 평가액의 100%가 지급되나요?",
      answer: "지분 확정 즉시 평가액의 90%를 일시 지급합니다. 10%는 향후 금리 변동 등을 대비한 유보금으로 적립됩니다.",
    },
    {
      question: "중도에 일부 지분 주택연금 상품에서 전체 지분 상품으로 전환할 수 있나요?",
      answer: "가능합니다. 전환 시 우대금리와 상속 컨설팅, 감정평가비 면제 혜택이 가능합니다.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Product Hero */}
      <section className="bg-background pt-24 pb-12 border-b border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            {/* Left: Product Info */}
            <div>
              <span className="inline-block px-3 py-1 bg-kb-yellow text-foreground rounded-full text-sm font-medium mb-4">
                ⭐ 가장 추천하는 상품
              </span>
              <h1 className="text-3xl md:text-4xl font-medium text-foreground mb-4">KB K-시니어 브릿지</h1>
              <p className="text-lg text-muted-foreground mb-6">
                주택 자산의 일부만 담보로 활용해 현금 흐름을 확보하고, 잔여 지분은 기존 소유·상속 구조를 유지하는
                주택연금 상품입니다
              </p>
              <div className="flex flex-wrap gap-3">
                <Button 
                  className="bg-kb-yellow hover:bg-kb-yellow-hover text-foreground font-medium"
                  onClick={() => setIsPhoneDialogOpen(true)}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  상담 신청하기
                </Button>
              </div>
            </div>

            {/* Right: Key Specs */}
            <Card className="bg-card border border-border">
              <CardContent className="p-6">
                <div className="space-y-4">
                  {productSpecs.map((spec, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 border-b border-border last:border-0"
                    >
                      <span className="text-muted-foreground">{spec.label}</span>
                      <span className={`text-xl font-medium ${spec.highlight ? "text-kb-yellow" : "text-foreground"}`}>
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Product Details Tabs */}
      <section className="bg-secondary py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <Tabs defaultValue="features" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-muted">
                <TabsTrigger
                  value="features"
                  className="data-[state=active]:bg-kb-yellow data-[state=active]:text-foreground"
                >
                  상품 특징
                </TabsTrigger>
                <TabsTrigger
                  value="payment-design"
                  className="data-[state=active]:bg-kb-yellow data-[state=active]:text-foreground"
                >
                  수령액 설계
                </TabsTrigger>
              </TabsList>

              <TabsContent value="features">
                <div className="grid md:grid-cols-2 gap-6">
                  {benefitCards.map((card, index) => (
                    <Card key={index} className="bg-card border border-border">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-8 h-8 rounded-full bg-kb-yellow-light flex items-center justify-center flex-shrink-0">
                            {card.icon}
                          </div>
                          <h3 className="text-lg font-medium text-foreground">{card.title}</h3>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">{card.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="payment-design">
                <Card className="bg-card border border-border">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-medium text-foreground mb-4 text-center">
                      유동화 비율에 따른 수령액 설계
                    </h3>
                    <p className="text-muted-foreground text-center mb-8">
                      수령액은{" "}
                      <span className="font-medium text-foreground">[주택 감정가 × 선택 지분율 × 지급 계수]</span>를
                      기반으로 산출됩니다.
                    </p>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse">
                        <thead>
                          <tr className="bg-kb-yellow text-foreground">
                            <th className="px-4 py-3 text-left font-medium border border-border">유동화 비율</th>
                            <th className="px-4 py-3 text-left font-medium border border-border">혜택 등급</th>
                            <th className="px-4 py-3 text-left font-medium border border-border">평가 계수 가산</th>
                            <th className="px-4 py-3 text-left font-medium border border-border">
                              주요 타겟 및 추천 용도
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            {
                              ratio: "10%",
                              grade: "Basic",
                              bonus: "기본",
                              target: "정기 건강검진, 부부 동반 국내 여행",
                            },
                            {
                              ratio: "15%",
                              grade: "Basic+",
                              bonus: "+0.1%p 가산",
                              target: "생활비 보조, 성인병 정밀 케어 서비스",
                            },
                            {
                              ratio: "20%",
                              grade: "Active",
                              bonus: "+0.2%p 가산",
                              target: "주택 부분 리모델링, 손주 돌봄 지원비",
                            },
                            {
                              ratio: "25%",
                              grade: "Active+",
                              bonus: "+0.3%p 가산",
                              target: "유럽/크루즈 등 장기 해외 여행",
                            },
                            {
                              ratio: "30%",
                              grade: "Premium",
                              bonus: "+0.5%p 가산",
                              target: "[임계점] 자녀 결혼 지원, 소자본 창업",
                              highlight: true,
                            },
                            {
                              ratio: "35%",
                              grade: "Premium+",
                              bonus: "+0.6%p 가산",
                              target: "전문 간병인 선결제 서비스 이용",
                            },
                            {
                              ratio: "40%",
                              grade: "Master",
                              bonus: "+0.8%p 가산",
                              target: "노후 대비 금융 포트폴리오 재구성",
                            },
                            {
                              ratio: "45%",
                              grade: "Master+",
                              bonus: "+0.9%p 가산",
                              target: "상속세 재원 미리 마련 (신탁 연계)",
                            },
                            {
                              ratio: "50%",
                              grade: "Golden",
                              bonus: "+1.0%p 가산",
                              target: "[최대치] 전액 유동화 전 단계의 최고 우대",
                              highlight: true,
                            },
                          ].map((row, index) => (
                            <tr
                              key={index}
                              className={`${row.highlight ? "bg-kb-yellow-light" : index % 2 === 0 ? "bg-background" : "bg-muted/50"}`}
                            >
                              <td className="px-4 py-3 border border-border font-medium text-foreground">
                                {row.ratio}
                              </td>
                              <td className="px-4 py-3 border border-border">
                                <span
                                  className={`inline-block px-2 py-1 rounded text-sm font-medium ${
                                    row.grade === "Golden"
                                      ? "bg-kb-yellow text-foreground"
                                      : row.grade.startsWith("Premium")
                                        ? "bg-amber-200 text-amber-900"
                                        : row.grade.startsWith("Master")
                                          ? "bg-purple-200 text-purple-900"
                                          : row.grade.startsWith("Active")
                                            ? "bg-green-200 text-green-900"
                                            : "bg-gray-200 text-gray-700"
                                  }`}
                                >
                                  {row.grade}
                                </span>
                              </td>
                              <td className="px-4 py-3 border border-border text-muted-foreground">{row.bonus}</td>
                              <td className="px-4 py-3 border border-border text-muted-foreground">{row.target}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Why This Product */}
      <section className="bg-kb-yellow-light py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <Card className="bg-card border border-kb-yellow">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-kb-yellow flex items-center justify-center flex-shrink-0">
                    <AlertCircle className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-foreground mb-2">김영수·이순자 부부에게 딱 맞는 이유</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      현재 연금 외 추가 수입이 필요한 상황에서 매월 안정적인 현금 흐름을 만들어줍니다. 또한 카드와
                      연계하여 사용 시 할인·적립 등 부가 혜택을 통해 실질적인 생활비 절감 효과까지 기대할 수 있습니다.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-background py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-medium text-foreground text-center mb-8">자주 묻는 질문</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`faq-${index}`}
                  className="bg-card border border-border rounded-lg px-6"
                >
                  <AccordionTrigger className="text-foreground font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-kb-beige py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-medium text-foreground mb-4">지금 바로 시작하세요</h2>
          <p className="text-muted-foreground mb-8">
            안정적이고 여유로운 노후를 위한 첫 걸음을 KB금융그룹과 함께하세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              className="bg-kb-yellow hover:bg-kb-yellow-hover text-foreground font-medium px-8"
              onClick={() => setIsPhoneDialogOpen(true)}
            >
              <Phone className="w-4 h-4 mr-2" />
              1588-9999 전화 상담
            </Button>
            <Button variant="outline" className="border-border text-foreground hover:bg-muted px-8">
              <a href="https://www.kbfg.com/kor/index.jsp">온라인 가입 신청</a>
            </Button>
          </div>
          <p className="text-muted-foreground text-sm mt-6">상담 시간: 평일 09:00 - 18:00 (토요일 09:00 - 13:00)</p>
        </div>
      </section>

      <ChatbotButton />

      {/* Phone Consultation Dialog */}
      <Dialog open={isPhoneDialogOpen} onOpenChange={setIsPhoneDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-xl">전화 상담 안내</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center py-6">
            <div className="w-16 h-16 rounded-full bg-kb-yellow flex items-center justify-center mb-4">
              <Phone className="w-8 h-8 text-foreground" />
            </div>
            <p className="text-muted-foreground mb-2">KB금융그룹 고객센터</p>
            <a 
              href="tel:1588-9999" 
              className="text-3xl font-bold text-kb-yellow hover:underline"
            >
              1588-9999
            </a>
            <p className="text-sm text-muted-foreground mt-4 text-center">
              상담 시간: 평일 09:00 - 18:00<br />
              (토요일 09:00 - 13:00)
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProductDetail;
