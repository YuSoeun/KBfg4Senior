import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import kbLogo from "@/assets/kb-logo-group.png";

interface HeaderProps {
  hideOnTop?: boolean;
}

const Header = ({ hideOnTop = false }: HeaderProps) => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(!hideOnTop);
  
  useEffect(() => {
    if (!hideOnTop) {
      setIsVisible(true);
      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = window.innerHeight * 0.5;
      setIsVisible(scrollY > threshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hideOnTop]);
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 bg-background border-b border-border transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={kbLogo} alt="KB금융그룹" className="h-8" />
        </Link>
        
        <nav className="flex items-center gap-8">
          <Link 
            to="/" 
            className={`text-base transition-colors hover:text-kb-yellow ${
              isActive("/") ? "text-kb-yellow font-medium" : "text-foreground"
            }`}
          >
            고객 이해
          </Link>
          <Link 
            to="/solutions" 
            className={`text-base transition-colors hover:text-kb-yellow ${
              isActive("/solutions") ? "text-kb-yellow font-medium" : "text-foreground"
            }`}
          >
            상품 추천
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;