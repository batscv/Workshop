
import { Users } from "lucide-react";
import { Button } from "@/components/UI/button";

interface CompanyCardProps {
  name: string;
  industry: string;
  description: string;
  logo: string;
  jobCount: number;
}

const CompanyCard = ({ name, industry, description, logo, jobCount }: CompanyCardProps) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-[1.02] hover:shadow-lg">
    <div className="h-32 bg-gradient-to-r from-brand-purple/10 to-brand-purple-dark/10 flex items-center justify-center p-4">
      <img src={logo} alt={`${name} logo`} className="max-h-full max-w-[140px] object-contain" />
    </div>
    <div className="p-6">
      <h3 className="font-bold text-lg">{name}</h3>
      <p className="text-sm text-gray-500 mb-3">{industry}</p>
      <p className="text-sm text-gray-600 line-clamp-3 mb-4">{description}</p>
      <div className="flex items-center justify-between">
        <div className="flex items-center text-sm text-gray-500">
          <Users size={16} className="mr-1" />
          <span>{jobCount} vagas ativas</span>
        </div>
        <Button variant="outline" className="text-brand-purple hover:text-brand-purple-dark">
          Ver Perfil
        </Button>
      </div>
    </div>
  </div>
);

const FeaturedCompanies = () => {
  const companies = [
    {
      id: 1,
      name: "TechCV",
      industry: "Tecnologia",
      description: "Empresa líder em soluções tecnológicas para o mercado cabo-verdiano, especializada em desenvolvimento web e mobile.",
      logo: "https://cdn.pixabay.com/photo/2021/05/24/09/15/internet-technology-6278384_1280.png",
      jobCount: 4,
    },
    {
      id: 2,
      name: "Hotel Oasis",
      industry: "Hotelaria e Turismo",
      description: "Rede de hotéis de luxo presente nas principais ilhas turísticas de Cabo Verde, oferecendo experiências únicas.",
      logo: "https://cdn.pixabay.com/photo/2018/05/04/09/26/hotel-3373659_1280.png",
      jobCount: 7,
    },
    {
      id: 3,
      name: "CVMarketing",
      industry: "Marketing e Publicidade",
      description: "Agência de marketing digital focada em estratégias de crescimento para empresas locais e internacionais.",
      logo: "https://cdn.pixabay.com/photo/2017/03/29/04/47/high-tech-2184718_1280.png",
      jobCount: 2,
    },
    {
      id: 4,
      name: "Cabo Tours",
      industry: "Turismo e Lazer",
      description: "Operadora turística especializada em excursões e atividades de ecoturismo nas ilhas de Cabo Verde.",
      logo: "https://cdn.pixabay.com/photo/2020/10/12/15/54/logo-5649667_1280.png",
      jobCount: 3,
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Empresas em Destaque</h2>
        <p className="section-subtitle">
          Conheça as empresas que estão a transformar o mercado de trabalho em Cabo Verde
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companies.map((company) => (
            <CompanyCard key={company.id} {...company} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="btn-secondary">
            Ver Todas as Empresas
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCompanies;
