import { Card } from "@/components/ui/card";
import { Zap, Shield, Brain, Sparkles } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Intégration d'outils IA",
    description: "Nous intégrons les meilleurs outils IA pour automatiser vos processus métiers"
  },
  {
    icon: Sparkles,
    title: "Création de chatbots intelligents",
    description: "Des assistants virtuels disponibles 24/7 pour vos clients"
  },
  {
    icon: Zap,
    title: "Automatisation de processus",
    description: "Simplifiez vos opérations avec des flux de travail automatisés"
  },
  {
    icon: Shield,
    title: "Formation et accompagnement IA",
    description: "Apprenez à maîtriser les outils IA sans compétences techniques"
  }
];

export const Features = () => {
  return (
    <section id="fonctionnalites" className="py-20 px-4 bg-muted/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Ce que nous faisons
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des solutions IA sur mesure pour transformer votre business
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-8 hover:shadow-lg transition-all">
              <div className="mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-2xl font-bold text-accent">
            Offotechword, votre passerelle vers la productivité du futur.
          </p>
        </div>
      </div>
    </section>
  );
};
