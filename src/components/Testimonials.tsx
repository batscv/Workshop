import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/UI/avatar";
import { Card, CardContent } from "@/components/UI/card";

interface TestimonialProps {
  content: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

const testimonials: TestimonialProps[] = [
  {
    content: "Através do CVTrabalho consegui encontrar o meu primeiro emprego como desenvolvedor. A plataforma é intuitiva e tem as melhores oportunidades do mercado cabo-verdiano.",
    name: "Carlos Silva",
    role: "Desenvolvedor Frontend",
    company: "TechCV",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    content: "Como recrutadora, o CVTrabalho tem sido essencial para encontrar talentos qualificados para a nossa empresa. Conseguimos reduzir o tempo de contratação em 40%.",
    name: "Daniela Monteiro",
    role: "Gestora de RH",
    company: "Hotel Oasis",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    content: "Estava à procura de uma oportunidade remota e em apenas duas semanas candidatando-me através do CVTrabalho, consegui uma posição que me permite trabalhar de qualquer ilha.",
    name: "Pedro Lopes",
    role: "Designer Gráfico",
    company: "CVMarketing",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
  },
];

const TestimonialCard = ({ content, name, role, company, avatar }: TestimonialProps) => (
  <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow bg-white h-full">
    <CardContent className="pt-6 px-6 pb-6 flex flex-col h-full">
      <div className="mb-4">
        <svg width="45" height="36" className="text-brand-purple fill-current opacity-20">
          <path d="M13.415.001C6.07 5.185.887 13.681.887 23.041c0 7.632 4.608 12.096 9.936 12.096 5.04 0 8.784-4.032 8.784-8.784 0-4.752-3.312-8.208-7.632-8.208-.864 0-2.016.144-2.304.288.72-4.896 5.328-10.656 9.936-13.536L13.415.001zm24.768 0c-7.2 5.184-12.384 13.68-12.384 23.04 0 7.632 4.608 12.096 9.936 12.096 4.896 0 8.784-4.032 8.784-8.784 0-4.752-3.456-8.208-7.776-8.208-.864 0-1.872.144-2.16.288.72-4.896 5.184-10.656 9.792-13.536L38.183.001z"></path>
        </svg>
      </div>
      <p className="text-gray-700 mb-6 flex-1">{content}</p>
      <div className="flex items-center">
        <Avatar className="h-10 w-10 mr-3">
          <AvatarImage src={avatar} alt={name} />
          <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div>
          <div className="font-semibold text-gray-900">{name}</div>
          <div className="text-sm text-gray-500">
            {role} · {company}
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

const Testimonials = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">O que dizem os nossos utilizadores</h2>
        <p className="section-subtitle">
          Histórias de sucesso de candidatos e recrutadores que utilizaram a nossa plataforma
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
