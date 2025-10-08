import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Bot, Globe, GraduationCap, Search, Wrench } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Automatisation d'entreprise",
    description: "Mise en place de systèmes automatisés (emails, gestion clients, facturation, etc.)",
    example: "Automatisation avec Make, Zapier, n8n"
  },
  {
    icon: Bot,
    title: "Chatbots IA intelligents",
    description: "Création d'assistants virtuels connectés à WhatsApp, sites web ou réseaux sociaux",
    example: "Assistant disponible 24/7 pour vos clients"
  },
  {
    icon: Globe,
    title: "Sites & Portails IA",
    description: "Création de sites no-code intégrant des fonctionnalités IA",
    example: "Lovable, Framer, Notion, Glide"
  },
  {
    icon: GraduationCap,
    title: "Formations IA sans code",
    description: "Sessions pour apprendre à utiliser les outils IA modernes",
    example: "ChatGPT, Notion AI, Leonardo.ai, etc."
  },
  {
    icon: Search,
    title: "Stratégie & Audit IA",
    description: "Analyse gratuite de vos processus pour proposer une automatisation adaptée",
    example: "Diagnostic personnalisé de vos besoins"
  },
  {
    icon: Wrench,
    title: "Solutions sur mesure",
    description: "Conception de systèmes personnalisés selon vos besoins",
    example: "CRM, reporting IA, tableaux de bord"
  }
];

const Services = () => {
  const handleWhatsAppContact = () => {
    window.open("https://wa.me/2250748223307", "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              Nos Services IA & No-Code
            </h1>
            <p className="text-xl text-muted-foreground mb-16 text-center max-w-3xl mx-auto">
              Nous combinons les meilleurs outils d'intelligence artificielle et de no-code pour 
              simplifier, automatiser et faire grandir votre business.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {services.map((service, index) => (
                <Card key={index} className="p-8 hover:shadow-lg transition-all">
                  <div className="mb-4">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground mb-2">{service.description}</p>
                    <p className="text-sm text-accent font-medium">{service.example}</p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" onClick={handleWhatsAppContact}>
                Demander un devis
              </Button>
              <Button size="lg" variant="outline" onClick={handleWhatsAppContact}>
                Réserver un appel IA
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
