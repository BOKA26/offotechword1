import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Qu'est-ce qu'Offotechword ?",
    answer: "Offotechword est une agence d'automatisation et d'intégration de solutions IA basée en Côte d'Ivoire. Nous aidons les entreprises, startups et indépendants à automatiser leurs processus et à tirer parti de l'intelligence artificielle sans avoir besoin de compétences en programmation."
  },
  {
    question: "À qui s'adressent vos services ?",
    answer: "Nos services s'adressent aux entrepreneurs, PME, startups, indépendants et toute entreprise souhaitant digitaliser et automatiser leurs opérations. Que vous soyez débutant ou expérimenté, nous adaptons nos solutions à votre niveau et vos besoins."
  },
  {
    question: "Faut-il savoir coder pour utiliser vos solutions ?",
    answer: "Absolument pas ! C'est justement notre spécialité : nous utilisons des outils no-code et des solutions IA qui ne nécessitent aucune compétence en programmation. Nous vous formons également à utiliser ces outils de manière autonome."
  },
  {
    question: "Proposez-vous un accompagnement personnalisé ?",
    answer: "Oui, nous proposons un accompagnement sur mesure adapté à vos besoins spécifiques. Nous commençons par un audit gratuit pour comprendre vos processus, puis nous vous proposons des solutions personnalisées avec un suivi régulier."
  },
  {
    question: "Quels outils IA utilisez-vous ?",
    answer: "Nous utilisons une variété d'outils modernes : ChatGPT, Make, Zapier, n8n, Notion AI, Leonardo.ai, Lovable, Framer, Glide, et bien d'autres. Nous choisissons les meilleurs outils en fonction de vos besoins spécifiques."
  },
  {
    question: "Puis-je tester une solution gratuitement ?",
    answer: "Oui ! Nous offrons un audit gratuit de vos processus pour identifier les opportunités d'automatisation. De plus, notre chatbot IA est disponible pour répondre à vos questions et vous orienter."
  },
  {
    question: "Offotechword est-il disponible à l'international ?",
    answer: "Bien que nous soyons basés en Côte d'Ivoire, nous travaillons avec des clients dans toute l'Afrique francophone et au-delà. Nos services sont entièrement accessibles en ligne, ce qui nous permet d'accompagner des entreprises partout dans le monde."
  },
  {
    question: "Comment puis-je vous contacter ?",
    answer: "Vous pouvez nous contacter par WhatsApp au +225 07 48 22 33 07, par email à contact@offotechword.com, ou via le formulaire de contact sur notre site. Nous sommes disponibles du lundi au vendredi de 8h00 à 18h00 et le samedi de 9h00 à 13h00."
  }
];

const FAQ = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              Questions fréquentes
            </h1>
            <p className="text-xl text-muted-foreground mb-16 text-center">
              Trouvez les réponses à vos questions sur nos services
            </p>

            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-lg font-semibold">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
