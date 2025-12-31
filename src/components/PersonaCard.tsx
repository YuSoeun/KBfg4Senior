import { User, Briefcase, Home, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface PersonaCardProps {
  name: string;
  role: string;
  age: number;
  birthYear: number;
  occupation: string;
  lifestyle: string[];
  economicMindset: string[];
}

const PersonaCard = ({ name, role, age, birthYear, occupation, lifestyle, economicMindset }: PersonaCardProps) => {
  return (
    <Card className="bg-card border border-border shadow-sm">
      <CardContent className="p-6">
        <div className="mb-6">
          <h3 className="text-2xl font-medium text-foreground">{name}</h3>
          <p className="text-muted-foreground">{role}</p>
        </div>
        
        <div className="space-y-5">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-kb-yellow-light flex items-center justify-center flex-shrink-0">
              <User className="w-5 h-5 text-kb-yellow" />
            </div>
            <div>
              <p className="font-medium text-foreground">나이</p>
              <p className="text-muted-foreground">{age}세 ({birthYear}년생)</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-kb-yellow-light flex items-center justify-center flex-shrink-0">
              <Briefcase className="w-5 h-5 text-kb-yellow" />
            </div>
            <div>
              <p className="font-medium text-foreground">직업</p>
              <p className="text-muted-foreground">{occupation}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-kb-yellow-light flex items-center justify-center flex-shrink-0">
              <Home className="w-5 h-5 text-kb-yellow" />
            </div>
            <div>
              <p className="font-medium text-foreground">라이프스타일</p>
              <ul className="text-muted-foreground space-y-1 mt-1">
                {lifestyle.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-kb-yellow-light flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-kb-yellow" />
            </div>
            <div>
              <p className="font-medium text-foreground">경제관념</p>
              <ul className="text-muted-foreground space-y-1 mt-1">
                {economicMindset.map((item, index) => (
                  <li key={index}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PersonaCard;