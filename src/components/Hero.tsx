import { Button } from "@/components/ui/button";
import { MessageSquare, ArrowRight } from "lucide-react";

interface HeroProps {
  onOpenChat: () => void;
}

export const Hero = ({ onOpenChat }: HeroProps) => {
  return (
    <section id="accueil" className="pt-32 pb-20 px-4">
      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Révolutionnez votre communication
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Offotechword : La plateforme intelligente qui transforme votre façon de communiquer avec l'IA
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" onClick={onOpenChat} className="group">
              <MessageSquare className="mr-2 h-5 w-5" />
              Essayer le chatbot IA
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => document.getElementById("fonctionnalites")?.scrollIntoView({ behavior: "smooth" })}>
              En savoir plus
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
