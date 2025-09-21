import React from 'react';
import { teamMembers } from '../constants/data';

const AboutPage: React.FC = () => {
  return (
    <div className="py-20">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Mission Section */}
        <section className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">A Nossa História</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto italic">
            "Nascemos de uma inquietação: ver o enorme talento local a perder-se no ruído digital. A nossa missão não é gerir páginas; é amplificar vozes."
          </p>
        </section>

        {/* Philosophy Section */}
        <section className="mb-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">A Nossa Filosofia</h2>
            <p className="text-lg text-gray-600 mb-4">
              Não somos uma agência tradicional. Somos uma equipa híbrida de criadores e estrategas.
            </p>
            <p className="text-lg text-gray-600">
              Estamos nas trincheiras do TikTok e do Instagram todos os dias. Aplicamos nos nossos clientes exatamente o que funciona para nós. Acreditamos em autenticidade, agilidade e resultados reais, não em métricas de vaidade.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <img src="https://picsum.photos/seed/philosophy/800/600" alt="Equipa a colaborar" className="rounded-lg shadow-xl w-full h-auto object-cover" />
          </div>
        </section>

        {/* Team Section */}
        <section className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Conheça a Equipa Fundadora</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {teamMembers.map((member) => (
              <div key={member.name} className="flex flex-col items-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-48 h-48 rounded-full object-cover mb-4 shadow-lg"
                />
                <h3 className="text-2xl font-bold">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-2">{member.role}</p>
                <p className="text-gray-600 text-center max-w-xs">{member.passion}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;