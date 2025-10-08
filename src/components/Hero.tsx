import { Button } from "@/components/ui/button";
import { MessageSquare, ArrowRight } from "lucide-react";

interface HeroProps {
  onOpenChat: () => void;
}

export const Hero = ({ onOpenChat }: HeroProps) => {
  return (
    <section id="accueil" className="pt-32 pb-20 px-4 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Offotechword – L'IA sans code au service de votre succès
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8">
            Nous aidons les entreprises, startups et indépendants à tirer parti de l'intelligence artificielle 
            pour automatiser, innover et croître, sans jamais écrire une ligne de code.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" onClick={onOpenChat} className="group">
              <MessageSquare className="mr-2 h-5 w-5" />
              Essayer le chatbot IA
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="/services">Découvrir nos services</a>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <a href="/contact">Demander un audit gratuit</a>
            </Button>
          </div>
          <p className="text-lg text-accent font-semibold">
            « Automatisez. Générez. Innovez — grâce à l'IA sans code. »
          </p>
        </div>
      </div>
    </section>
  );
};
