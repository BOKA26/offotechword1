import { Card } from "@/components/ui/card";
import { Bot, Zap, Shield, Globe } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "IA Avancée",
    description: "Chatbot intelligent alimenté par les dernières technologies d'IA pour des conversations naturelles"
  },
  {
    icon: Zap,
    title: "Réponses Instantanées",
    description: "Obtenez des réponses rapides et précises à toutes vos questions en temps réel"
  },
  {
    icon: Shield,
    title: "Sécurisé et Fiable",
    description: "Vos données sont protégées avec les plus hauts standards de sécurité"
  },
  {
    icon: Globe,
    title: "Disponible 24/7",
    description: "Un assistant virtuel toujours disponible pour répondre à vos besoins"
  }
];

export const Features = () => {
  return (
    <section id="fonctionnalites" className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Fonctionnalités Puissantes
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez comment Offotechword peut transformer votre expérience de communication
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
