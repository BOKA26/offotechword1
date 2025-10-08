import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Target, Eye, Heart, Sparkles } from "lucide-react";

const values = [
  {
    icon: Sparkles,
    title: "Innovation & Créativité",
    description: "Nous repoussons les limites de l'IA pour créer des solutions uniques"
  },
  {
    icon: Heart,
    title: "Simplicité & Accessibilité",
    description: "Rendre l'IA accessible à tous, sans compétences techniques"
  },
  {
    icon: Target,
    title: "Résultats & Excellence",
    description: "Nous nous engageons à livrer des résultats mesurables et de qualité"
  },
  {
    icon: Eye,
    title: "Éthique & Confiance",
    description: "Transparence et intégrité dans chacune de nos actions"
  }
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              Qui sommes-nous ?
            </h1>
            <p className="text-xl text-muted-foreground mb-12 text-center">
              Offotechword est une agence d'automatisation et de solutions IA basée en Côte d'Ivoire. 
              Nous aidons les entreprises à digitaliser leurs opérations grâce à des outils IA et no-code 
              puissants, simples et accessibles.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <Card className="p-8">
                <div className="mb-4">
                  <Target className="h-12 w-12 text-primary mb-4" />
                  <h2 className="text-2xl font-semibold mb-3">Notre Mission</h2>
                </div>
                <p className="text-muted-foreground">
                  Rendre l'intelligence artificielle accessible à tous et aider les entreprises à 
                  atteindre une efficacité optimale sans dépendre de la programmation.
                </p>
              </Card>

              <Card className="p-8">
                <div className="mb-4">
                  <Eye className="h-12 w-12 text-accent mb-4" />
                  <h2 className="text-2xl font-semibold mb-3">Notre Vision</h2>
                </div>
                <p className="text-muted-foreground">
                  Devenir le leader de l'automatisation IA sans code en Afrique francophone.
                </p>
              </Card>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-8 text-center">Nos Valeurs</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {values.map((value, index) => (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <value.icon className="h-10 w-10 text-primary mb-4" />
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
