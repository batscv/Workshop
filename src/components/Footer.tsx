import { Briefcase } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0d1b2a] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Briefcase className="h-6 w-6 text-brand-accent-blue" />
              <span className="text-xl font-bold">WorkBridges</span>
            </div>
            <p className="text-sm text-gray-300 mb-6">
              A maior plataforma de empregos de Cabo Verde, conectando talentos e empresas em todas as ilhas do arquipélago.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Para Candidatos</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white">Procurar Emprego</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Criar Perfil</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Dicas de Carreira</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Pesquisa Salarial</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Para Empresas</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white">Publicar Vaga</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Planos e Preços</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Encontrar Talentos</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Soluções de Recrutamento</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Recursos</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-white">Sobre Nós</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Contacto</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Política de Privacidade</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">Termos de Uso</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 text-sm text-gray-400 text-center">
          <p>© {new Date().getFullYear()} WorkBridges. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
