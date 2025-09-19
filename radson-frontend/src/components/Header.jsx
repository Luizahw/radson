// src/components/Header.jsx
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Serviços', href: '#servicos' },
    { name: 'Corpo Clínico', href: '#corpo-clinico' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 w-full">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Lembre de ter um logo SVG ou PNG em /assets/ */}
        <a href="#home">
          {/* Supondo que seu logo se chame 'logo-radson.svg' */}
          <img 
            src="/assets/logo.svg" 
            alt="Logo da RADSON" 
            className="h-10" // Ajuste a altura conforme necessário
          />
        </a>
        
        {/* Navegação para Desktop */}
        <nav className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-radson-dark font-medium hover:text-radson-red transition-colors duration-300">{link.name}</a>
          ))}
        </nav>
        <a href="#contato" className="hidden md:block bg-radson-red text-white px-5 py-2 rounded-full hover:bg-red-700 transition-colors duration-300">Agendar</a>

        {/* Botão para Menu Mobile */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-radson-red focus:outline-none">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col items-center p-4 space-y-4">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-radson-dark font-medium text-lg" onClick={() => setIsOpen(false)}>{link.name}</a>
            ))}
            <a href="#contato" className="w-full text-center bg-radson-red text-white py-2 rounded-full" onClick={() => setIsOpen(false)}>Agendar</a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;