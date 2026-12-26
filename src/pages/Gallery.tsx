import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import projetEcommerce from "@/assets/gallery/projet-ecommerce.jpg";
import atelierNocode from "@/assets/gallery/atelier-nocode.jpg";
import formationAbidjan from "@/assets/gallery/formation-abidjan.jpg";
import chatbotDeployment from "@/assets/gallery/chatbot-deployment.jpg";
import certificats from "@/assets/gallery/certificats.jpg";
import formationNotion from "@/assets/gallery/formation-notion.jpg";

const galleryItems = [
  {
    image: projetEcommerce,
    title: "Projet d'automatisation e-commerce",
    description: "Intégration IA pour boutique en ligne"
  },
  {
    image: atelierNocode,
    title: "Atelier d'automatisation no-code",
    description: "Workshop Make & Zapier"
  },
  {
    image: formationAbidjan,
    title: "Session de formation IA à Abidjan",
    description: "Formation ChatGPT & outils IA"
  },
  {
    image: chatbotDeployment,
    title: "Déploiement d'un chatbot IA client",
    description: "Automatisation du support client avec IA"
  },
  {
    image: certificats,
    title: "Remise de certificats à nos apprenants IA",
    description: "Certification IA sans code"
  },
  {
    image: formationNotion,
    title: "Formation avancée Notion AI",
    description: "Maîtriser Notion avec l'IA"
  }
];

const Gallery = () => {
  const handleWhatsAppContact = () => {
    window.open("https://wa.me/2250757705986", "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              Galerie de nos projets & formations IA
            </h1>
            <p className="text-xl text-muted-foreground mb-16 text-center max-w-3xl mx-auto">
              Découvrez nos projets d'automatisation, nos ateliers IA et les moments forts avec nos partenaires et clients.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {galleryItems.map((item, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="relative overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button size="lg" onClick={handleWhatsAppContact}>
                Rejoignez nos prochaines sessions IA
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;
