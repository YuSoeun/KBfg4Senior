import { Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ConcernsProps {
  concerns: string[];
}

const FinancialConcerns = ({ concerns }: ConcernsProps) => {
  return (
    <Card className="bg-card border border-border shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-kb-yellow-light flex items-center justify-center">
            <Heart className="w-5 h-5 text-kb-yellow" />
          </div>
          <h3 className="text-xl font-medium text-foreground">금융 고민</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-3 mb-6">
          {concerns.map((concern, index) => (
            <p key={index} className="text-muted-foreground">• {concern}</p>
          ))}
        </div>
        
        <Button asChild className="bg-kb-yellow hover:bg-kb-yellow-hover text-foreground font-medium">
          <Link to="/solutions">맞춤 금융 상품 보기</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default FinancialConcerns;