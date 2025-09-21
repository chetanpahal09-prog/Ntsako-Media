import React, { useState } from 'react';
import { FacebookIcon, InstagramIcon, TiktokIcon, WhatsappIcon } from '../components/icons';

const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [project, setProject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Contacto do Site - ${project || 'Novo Projeto'}`;
    const body = `Nome: ${name}\nContacto: ${contact}\n\nMensagem:\n${message}`;
    window.location.href = `mailto:ntsakomedia258@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };


  return (
    <div className="py-20">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Vamos Contar a Sua História Juntos.</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Tem um projeto em mente? Uma dúvida? Preencha o formulário ou use um dos nossos canais diretos. Estamos prontos para ouvir.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <form onSubmit={handleSubmit}>
              <div className="mb-5">
                <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900">Nome</label>
                <input 
                  type="text" 
                  id="name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" 
                  placeholder="O seu nome" 
                  required 
                />
              </div>
              <div className="mb-5">
                <label htmlFor="contact" className="block mb-2 text-sm font-medium text-gray-900">Email ou Telefone</label>
                <input 
                  type="text" 
                  id="contact" 
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" 
                  placeholder="exemplo@email.com ou 8xxxxxxxx" 
                  required 
                />
              </div>
              <div className="mb-5">
                <label htmlFor="project" className="block mb-2 text-sm font-medium text-gray-900">Nome da Empresa/Projeto</label>
                <input 
                  type="text" 
                  id="project" 
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" 
                  placeholder="A sua marca" 
                />
              </div>
              <div className="mb-5">
                <label htmlFor="message" className="block mb-2 text-sm font-medium text-gray-900">Como podemos ajudar?</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500" 
                  placeholder="Conte-nos sobre o seu desafio..."
                  required
                ></textarea>
              </div>
              <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center">Enviar Mensagem</button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Outras Formas de Contacto</h3>
              <div className="space-y-4">
                <p className="text-lg">
                  <span className="font-semibold">Email:</span> <a href="mailto:ntsakomedia258@gmail.com" className="text-blue-600 hover:underline">ntsakomedia258@gmail.com</a>
                </p>
                <p className="text-lg text-gray-700">
                  Para uma resposta mais imediata e um toque pessoal, clique abaixo e vamos conversar diretamente no WhatsApp. Estamos ansiosos por ouvir a sua ideia!
                </p>
                <a href="https://wa.me/258863297096" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-colors">
                  <WhatsappIcon />
                  <span>Conversar no WhatsApp</span>
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold mb-4">Encontre-nos Online</h3>
              <div className="flex space-x-4">
                 <a href="https://www.facebook.com/ntsakomedia258" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900"><FacebookIcon /></a>
                 <a href="https://www.instagram.com/ntsako__media/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900"><InstagramIcon /></a>
                 <a href="https://www.tiktok.com/@ntsako.media" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900"><TiktokIcon /></a>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4">Nossa Base</h3>
              <p className="text-lg text-gray-700 mb-2">Baseados no coração de Xai-Xai, Gaza.</p>
              <div className="w-full h-48 bg-gray-300 rounded-lg overflow-hidden">
                <img src="https://picsum.photos/seed/map/800/400" alt="Mapa de Xai-Xai" className="w-full h-full object-cover"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;