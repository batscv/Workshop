
import { Button } from "@/components/UI/button";

const CallToAction = () => {
  return (
    <section className="py-16 hero-gradient">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Pronto para encontrar o emprego dos teus sonhos?
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 opacity-90">
          Junta-te a milhares de candidatos e empresas em Cabo Verde.
          Cria o teu perfil gratuitamente e começa a tua jornada profissional hoje!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button className="bg-white text-brand-purple hover:bg-gray-100 font-medium px-8 py-6 text-lg h-auto">
            Sou Candidato
          </Button>
          <Button variant="outline" className="border-white text-white hover:bg-white/10 font-medium px-8 py-6 text-lg h-auto">
            Sou Recrutador
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
