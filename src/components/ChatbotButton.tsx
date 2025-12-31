import { MessageCircle } from "lucide-react";

const ChatbotButton = () => {
  return (
    <button
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-kb-yellow hover:bg-kb-yellow-hover text-foreground px-5 py-3 rounded-full shadow-lg transition-all hover:scale-105"
      onClick={() => alert("KB 시너지 큐레이터가 곧 연결됩니다.")}
    >
      <MessageCircle className="w-5 h-5" />
      <span className="font-medium">상담 문의</span>
    </button>
  );
};

export default ChatbotButton;