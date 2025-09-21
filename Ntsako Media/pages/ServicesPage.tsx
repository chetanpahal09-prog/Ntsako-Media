
import React from 'react';
import { Link } from 'react-router-dom';

const ServicesPage: React.FC = () => {
  return (
    <div className="py-20">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">O Que Fazemos</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Soluções claras e focadas nos seus resultados. Organizamos os nossos serviços pelos problemas que ajudamos a resolver.</p>
        </div>

        {/* Service Section 1 */}
        <section className="mb-16 bg-white p-10 rounded-xl shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">"Quer construir uma comunidade online, mas não tem tempo nem ideias?"</h2>
          <p className="text-lg text-gray-600 mb-6">A sua presença digital é o seu cartão de visita. Nós garantimos que seja memorável e eficaz.</p>
          <div className="border-t pt-6">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">Solução: Gestão de Redes Sociais</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Planeamento e criação de calendário de conteúdo mensal.</li>
              <li>Publicação consistente em plataformas chave (Instagram, Facebook, TikTok).</li>
              <li>Interação com a comunidade (responder a comentários e mensagens).</li>
              <li>Relatórios de desempenho mensais para acompanhar o crescimento.</li>
            </ul>
          </div>
        </section>

        {/* Service Section 2 */}
        <section className="mb-16 bg-white p-10 rounded-xl shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">"O seu conteúdo não está a gerar impacto nem a contar a sua verdadeira história?"</h2>
          <p className="text-lg text-gray-600 mb-6">Conteúdo é rei, mas conteúdo autêntico e de alta qualidade é o império. Nós criamo-lo para si.</p>
          <div className="border-t pt-6">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">Solução: Criação de Conteúdo</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li><strong>Identidade Visual:</strong> Criação de nome e logótipo para dar uma identidade forte à sua marca.</li>
              <li><strong>Manual de Identidade Visual:</strong> Documento completo com regras de uso da marca (cores, tipografia, logótipo) para garantir consistência em todas as plataformas.</li>
              <li><strong>Vídeos Curtos:</strong> Produção de Reels e TikToks dinâmicos e alinhados com as tendências.</li>
              <li><strong>Fotografia Profissional:</strong> Sessões de fotos de produtos, equipa ou espaço.</li>
              <li><strong>Design Gráfico:</strong> Criação de posts, stories e banners com identidade visual forte.</li>
            </ul>
          </div>
        </section>

        {/* Service Section 3 */}
        <section className="mb-20 bg-white p-10 rounded-xl shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">"Precisa de resultados rápidos e de alcançar mais clientes?"</h2>
          <p className="text-lg text-gray-600 mb-6">Crescimento orgânico é fundamental, mas os anúncios pagos são o acelerador que o seu negócio precisa.</p>
          <div className="border-t pt-6">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">Solução: Anúncios Pagos (Facebook/Instagram Ads)</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Definição de estratégia e público-alvo.</li>
              <li>Criação de criativos (imagens e vídeos) para os anúncios.</li>
              <li>Gestão e otimização contínua das campanhas.</li>
              <li>Análise de resultados para maximizar o retorno do investimento (ROI).</li>
            </ul>
          </div>
        </section>

        {/* Packages Table */}
        <section className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">Os Nossos Pacotes</h2>
            <div className="overflow-x-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 min-w-max md:min-w-full">
                  {['Presença Digital', 'Crescimento Digital', 'Domínio Total'].map((pkg, index) => (
                      <div key={pkg} className={`p-8 rounded-lg border-2 ${index === 1 ? 'border-blue-600' : 'border-gray-200'} bg-white text-left flex flex-col`}>
                          {index === 1 && <span className="text-center bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full -mt-12 mx-auto mb-4">MAIS POPULAR</span>}
                          <h3 className="text-2xl font-bold text-center mb-4">{pkg}</h3>
                          <p className="text-gray-600 text-center mb-6 h-12">{index === 0 ? 'Ideal para começar.' : index === 1 ? 'Para quem quer crescer.' : 'A solução completa.'}</p>
                          <ul className="space-y-4 text-gray-700 flex-grow">
                              <li className="flex items-center"><span className="text-green-500 mr-2">&#10003;</span> Gestão de 2 Redes</li>
                              <li className="flex items-center"><span className="text-green-500 mr-2">&#10003;</span> 12 Posts Mensais</li>
                              <li className={`flex items-center ${index < 1 ? 'text-gray-400' : ''}`}><span className={`${index < 1 ? 'text-gray-400' : 'text-green-500'} mr-2`}>&#10003;</span> 4 Vídeos Curtos</li>
                              <li className={`flex items-center ${index < 2 ? 'text-gray-400' : ''}`}><span className={`${index < 2 ? 'text-gray-400' : 'text-green-500'} mr-2`}>&#10003;</span> Gestão de Anúncios</li>
                          </ul>
                          <Link
                            to="/contacto"
                            className={`block text-center w-full mt-8 py-3 px-6 font-semibold rounded-lg transition-colors ${index === 1 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}>
                            Saber Mais
                          </Link>
                      </div>
                  ))}
              </div>
            </div>
        </section>
      </div>
    </div>
  );
};

export default ServicesPage;
