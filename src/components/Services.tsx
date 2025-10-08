import { Card } from "@/components/ui/card";
import { MessageSquare, FileText, Users, Sparkles } from "lucide-react";

const services = [
  {
    icon: MessageSquare,
    title: "Chat Intelligent",
    description: "Conversations fluides et naturelles avec notre IA avancée pour tous vos besoins"
  },
  {
    icon: FileText,
    title: "Génération de Contenu",
    description: "Créez du contenu de qualité rapidement avec l'aide de notre assistant IA"
  },
  {
    icon: Users,
    title: "Support Client",
    description: "Améliorez votre service client avec un chatbot disponible 24/7"
  },
  {
    icon: Sparkles,
    title: "Solutions Personnalisées",
    description: "Des réponses adaptées à vos besoins spécifiques grâce à l'apprentissage automatique"
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Nos Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une gamme complète de solutions pour répondre à tous vos besoins
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="p-8 hover:shadow-lg transition-all hover:scale-105" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-lg">{service.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
