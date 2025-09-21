import React from 'react';
import { NavLink } from 'react-router-dom';
import { FacebookIcon, InstagramIcon, TiktokIcon, WhatsappIcon } from './icons';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-gray-900 text-white overflow-hidden">
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center opacity-10"
        style={{ backgroundImage: "url('https://i.imgur.com/V7052aH.png')" }}
        aria-hidden="true"
      ></div>
      <div className="relative max-w-screen-xl mx-auto p-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Ntsako Media</h3>
            <p className="text-gray-400">Ajudamos negócios e artistas locais a conectar-se com o seu público através de conteúdo autêntico e marketing que funciona.</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li><NavLink to="/sobre" className="hover:text-blue-400 transition-colors">Sobre Nós</NavLink></li>
              <li><NavLink to="/servicos" className="hover:text-blue-400 transition-colors">Serviços</NavLink></li>
              <li><NavLink to="/portfolio" className="hover:text-blue-400 transition-colors">Portfólio</NavLink></li>
              <li><NavLink to="/contacto" className="hover:text-blue-400 transition-colors">Contacto</NavLink></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Siga-nos</h3>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/ntsakomedia258" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><FacebookIcon /></a>
              <a href="https://www.instagram.com/ntsako__media/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><InstagramIcon /></a>
              <a href="https://www.tiktok.com/@ntsako.media" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><TiktokIcon /></a>
              <a href="https://wa.me/258863297096" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors"><WhatsappIcon /></a>
            </div>
            <p className="mt-4 text-gray-400">Baseados no coração de Xai-Xai, Moçambique.</p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-800 pt-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Ntsako Media. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;