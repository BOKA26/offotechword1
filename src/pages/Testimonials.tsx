import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Aïcha K.",
    role: "Directrice marketing",
    company: "Startup Abidjan",
    content: "Grâce à Offotechword, nous avons automatisé nos campagnes marketing en 2 semaines. Résultat : +35 % de productivité sans recruter !",
    rating: 5
  },
  {
    name: "Mohamed D.",
    role: "Fondateur",
    company: "E-commerce CI",
    content: "Le chatbot IA a transformé notre service client. Nos clients obtiennent des réponses instantanées 24/7. Un investissement qui s'est rentabilisé en un mois.",
    rating: 5
  },
  {
    name: "Fatou S.",
    role: "Gérante",
    company: "PME Services",
    content: "L'équipe d'Offotechword a su comprendre nos besoins et nous proposer des solutions simples et efficaces. La formation était claire et accessible.",
    rating: 5
  }
];

const Testimonials = () => {
  const handleWhatsAppContact = () => {
    window.open("https://wa.me/2250748223307", "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-5xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              Ils nous font confiance
            </h1>
            <p className="text-xl text-muted-foreground mb-16 text-center">
              Découvrez les témoignages de nos clients satisfaits
            </p>

            <div className="grid md:grid-cols-1 gap-8 mb-12">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-lg mb-6 italic">"{testimonial.content}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-xl font-semibold text-primary">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role} – {testimonial.company}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button size="lg" onClick={handleWhatsAppContact}>
                Partager mon expérience
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Testimonials;
