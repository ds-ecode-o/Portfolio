import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!isVisible) return null;

  return (
    <Button
      size="icon"
      className="fixed bottom-8 right-8 z-50 bg-gradient-primary hover-glow-primary shadow-lg"
      onClick={scrollToTop}
      data-testid="button-scroll-to-top"
    >
      <ArrowUp className="w-5 h-5" />
    </Button>
  );
}
