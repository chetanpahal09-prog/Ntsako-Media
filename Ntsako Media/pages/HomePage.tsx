import React from 'react';
import { Link } from 'react-router-dom';
import { SocialMediaIcon, ContentCreationIcon, AdsStrategyIcon } from '../components/icons';
import { portfolioCases } from '../constants/data';

const HomePage: React.FC = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-white">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center" 
          style={{ backgroundImage: "url('https://i.imgur.com/V7052aH.png')" }} 
          aria-hidden="true"
        ></div>
        <div className="absolute inset-0 bg-black bg-opacity-60" aria-hidden="true"></div>
        <div className="relative z-10 text-center p-4">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">Ntsako Media: A Alegria que Conecta a Sua Marca em Moçambique.</h1>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto drop-shadow-md">Ajudamos negócios e artistas locais a conectar-se com o seu público através de conteúdo autêntico e marketing que funciona.</p>
          <Link to="/contacto" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105">
            Receba um Diagnóstico Digital Gratuito
          </Link>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <h3 className="text-xl font-semibold text-gray-600 mb-6">Confiam em Nós</h3>
          <div className="flex justify-center items-center space-x-8 md:space-x-12 grayscale opacity-60">
            <span className="text-2xl font-bold">Cliente A</span>
            <span className="text-2xl font-bold">Cliente B</span>
            <span className="text-2xl font-bold">Cliente C</span>
            <span className="text-2xl font-bold">Cliente D</span>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Como Podemos Ajudar</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">Os nossos pilares de serviço para impulsionar a sua presença digital.</p>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="p-8 rounded-lg transition duration-300 hover:shadow-xl hover:-translate-y-2">
              <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
                <SocialMediaIcon />
              </div>
              <h3 className="text-2xl font-bold mb-2">Gestão de Redes Sociais</h3>
              <p className="text-gray-600">Construímos e nutrimos comunidades online que se tornam clientes fiéis.</p>
            </div>
            <div className="p-8 rounded-lg transition duration-300 hover:shadow-xl hover:-translate-y-2">
              <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
                <ContentCreationIcon />
              </div>
              <h3 className="text-2xl font-bold mb-2">Criação de Conteúdo</h3>
              <p className="text-gray-600">Contamos a sua história através de vídeos, fotos e designs que geram impacto.</p>
            </div>
            <div className="p-8 rounded-lg transition duration-300 hover:shadow-xl hover:-translate-y-2">
              <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
                <AdsStrategyIcon />
              </div>
              <h3 className="text-2xl font-bold mb-2">Estratégia de Anúncios</h3>
              <p className="text-gray-600">Aceleramos o seu crescimento, alcançando mais clientes com anúncios otimizados.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Highlight */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-screen-xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">O Nosso Trabalho em Ação</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {portfolioCases.slice(0,3).map((item, index) => (
              <Link to="/portfolio" key={index} className="group relative block overflow-hidden rounded-lg">
                <img src={item.images[0]} alt={item.client} className="w-full h-80 object-cover transition duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-60 transition duration-300 flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold">{item.client}</h3>
                    <p className="opacity-0 group-hover:opacity-100 transition duration-300 transform translate-y-4 group-hover:translate-y-0">{item.field}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
           <div className="text-center mt-12">
            <Link to="/portfolio" className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300">
                Ver Mais Projetos
            </Link>
        </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;