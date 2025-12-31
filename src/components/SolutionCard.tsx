import { TrendingUp, Shield, Home, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface SolutionCardProps {
  tag: string;
  tagVariant: "primary" | "outline";
  icon: React.ReactNode;
  title: string;
  provider: string;
  description: string;
  features: string[];
  additionalLabel: string;
  additionalValue: string;
  buttonText: string;
  buttonVariant: "primary" | "outline";
  linkTo?: string;
  isExternal?: boolean;
}

const SolutionCard = ({
  tag,
  tagVariant,
  icon,
  title,
  provider,
  description,
  features,
  additionalLabel,
  additionalValue,
  buttonText,
  buttonVariant,
  linkTo = "/product-detail",
  isExternal = false,
}: SolutionCardProps) => {
  return (
    <Card className="bg-card border border-border shadow-sm h-full flex flex-col">
      <CardContent className="p-6 flex flex-col h-full">
        {/* Tag and Icon Row */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-lg bg-kb-yellow-light flex items-center justify-center">
            {icon}
          </div>
          <span 
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              tagVariant === "primary" 
                ? "bg-kb-yellow text-foreground" 
                : "border border-border text-muted-foreground"
            }`}
          >
            {tag}
          </span>
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-medium text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm mb-4">{description}</p>
        
        {/* Features */}
        <div className="mb-4">
          <h4 className="font-medium text-foreground mb-2">주요 특징</h4>
          <ul className="space-y-1">
            {features.map((feature, index) => (
              <li key={index} className="text-muted-foreground text-sm">• {feature}</li>
            ))}
          </ul>
        </div>
        
        {/* Additional Info */}
        <div className="mb-6 mt-auto">
          <h4 className="font-medium text-foreground mb-1">{additionalLabel}</h4>
          <p className="text-muted-foreground text-sm">{additionalValue}</p>
        </div>
        
        {/* Button */}
        <Button 
          asChild 
          className={`w-full ${
            buttonVariant === "primary"
              ? "bg-kb-yellow hover:bg-kb-yellow-hover text-foreground"
              : "bg-transparent border border-border text-foreground hover:bg-muted"
          }`}
        >
          {isExternal ? (
            <a href={linkTo} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
              {buttonText}
              <ArrowRight className="w-4 h-4" />
            </a>
          ) : (
            <Link to={linkTo} className="flex items-center justify-center gap-2">
              {buttonText}
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </Button>
      </CardContent>
    </Card>
  );
};

export default SolutionCard;