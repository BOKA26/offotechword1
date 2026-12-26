import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

const engagements = [
  { titre: "On commence par votre besoin", texte: "Un premier échange pour comprendre votre travail et ce qui vous prend du temps." },
  { titre: "Vous voyez le travail avancer", texte: "Une première version à essayer, puis nous l’ajustons ensemble." },
  { titre: "Vous restez autonome", texte: "Une formation simple pour que votre équipe se serve de l’outil sans nous." },
  { titre: "Vous avez un contact direct", texte: "Vos questions passent par WhatsApp, avant comme après la livraison." }
];

const Engagements = () => {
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
              Comment nous travaillons
            </h1>
            <p className="text-xl text-muted-foreground mb-16 text-center">
              Quatre engagements, du premier échange à la livraison
            </p>

            <ol className="grid md:grid-cols-2 gap-x-12 gap-y-10 mb-14">
              {engagements.map((e, i) => (
                <li key={e.titre} className="border-t-2 border-primary pt-5">
                  <span className="text-primary font-bold">{i + 1}</span>
                  <h2 className="text-xl font-semibold mt-1 mb-2">{e.titre}</h2>
                  <p className="text-muted-foreground">{e.texte}</p>
                </li>
              ))}
            </ol>

            <div className="text-center">
              <Button size="lg" onClick={handleWhatsAppContact}>
                Parler de mon projet
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Engagements;
