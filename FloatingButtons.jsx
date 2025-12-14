import React, { useState, useEffect } from "react";
import { ArrowUp, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);

    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: document.title,
          url: window.location.href,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copiado para a área de transferência!");
    }
  };

  return (
    <div
      className={`fixed bottom-4 right-4 md:bottom-8 md:right-8 flex flex-col gap-2 md:gap-4 z-40 transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      }`}
    >
      <Button
        size="icon"
        onClick={handleShare}
        className="rounded-full bg-slate-900 hover:bg-slate-800 text-white border border-orange-500 shadow-xl w-11 h-11 md:w-14 md:h-14 touch-manipulation active:scale-95 transition-transform"
        aria-label="Compartilhar página"
      >
        <Share2 className="w-5 h-5 md:w-6 md:h-6" />
      </Button>

      <Button
        size="icon"
        onClick={scrollToTop}
        className="rounded-full bg-[#ff6600] hover:bg-[#ff5722] text-white shadow-xl w-11 h-11 md:w-14 md:h-14 touch-manipulation active:scale-95 transition-transform"
        aria-label="Voltar ao topo da página"
      >
        <ArrowUp className="w-5 h-5 md:w-7 md:h-7" />
      </Button>
    </div>
  );
}