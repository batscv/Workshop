const Hero = () => {
  return (
    <section className="hero-gradient py-16 md:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-6">
            Conectamos Talentos a oputunidade
          </h1>
          <p className="text-lg md:text-xl max-w-1xl mb-10" style={{animationDelay: "0.2s"}}>
            A plataforma de emprego em Cabo Verde que Liga Candidatos a empregos.


          </p>

          <div className="w-full max-w-3xl bg-white rounded-lg shadow-lg p-2">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-grow">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  width="20" height="20" fill="none"
                  stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  type="text"
                  placeholder="Cargo, empresa ou palavra-chave"
                  className="pl-10 pr-3 py-3 w-full rounded-md border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </div>
              <div className="relative md:w-1/3">
                <select className="w-full py-3 px-3 rounded-md border border-gray-200 appearance-none focus:outline-none focus:ring-2 focus:ring-brand">
                  <option value="">Todas as ilhas</option>
                  <option value="santiago">Santiago</option>
                  <option value="sal">Sal</option>
                  <option value="sao-vicente">São Vicente</option>
                  <option value="boa-vista">Boa Vista</option>
                  <option value="remote">Trabalho Remoto</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg className="fill-current h-4 w-4" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </div>
              </div>
              <button
                type="button"
                className="bg-[#3DD6C8] text-black px-6 py-3 rounded-md hover:opacity-55 transition-opacity"
              >
                Pesquisar
              </button>
            </div>
          </div>

          <div className="mt-8 text-sm flex items-center space-x-4">
            <span>Pesquisas populares:</span>
            <div className="flex flex-wrap gap-2">
              <span className="bg-white/20 px-3 py-1 rounded-full hover:bg-white/30 cursor-pointer transition-colors">
                Desenvolvimento Web
              </span>
              <span className="bg-white/20 px-3 py-1 rounded-full hover:bg-white/30 cursor-pointer transition-colors">
                Marketing Digital
              </span>
              <span className="bg-white/20 px-3 py-1 rounded-full hover:bg-white/30 cursor-pointer transition-colors">
                Turismo
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
