import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = ({ activePage, navigateTo }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-[#EAE4DD] shadow-sm fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button onClick={() => navigateTo('accueil')} className="flex items-center">
            <div className="w-12 h-12 bg-[#5A3E2B] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">B</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => navigateTo('accueil')}
              className={`font-medium ${activePage === 'accueil' ? 'text-[#5A3E2B]' : 'text-gray-600 hover:text-[#5A3E2B]'}`}
            >
              Accueil
            </button>
            <button 
              onClick={() => navigateTo('services')}
              className={`font-medium ${activePage === 'services' ? 'text-[#5A3E2B]' : 'text-gray-600 hover:text-[#5A3E2B]'}`}
            >
              Services
            </button>
            <button 
              onClick={() => navigateTo('apropos')}
              className={`font-medium ${activePage === 'apropos' ? 'text-[#5A3E2B]' : 'text-gray-600 hover:text-[#5A3E2B]'}`}
            >
              À propos
            </button>
            <button 
              onClick={() => navigateTo('projets')}
              className={`font-medium ${activePage === 'projets' ? 'text-[#5A3E2B]' : 'text-gray-600 hover:text-[#5A3E2B]'}`}
            >
              Projets
            </button>
            <button 
              onClick={() => navigateTo('contact')}
              className={`font-medium ${activePage === 'contact' ? 'text-[#5A3E2B]' : 'text-gray-600 hover:text-[#5A3E2B]'}`}
            >
              Contact
            </button>
          </nav>

          {/* CTA Button */}
          <button 
            onClick={() => navigateTo('contact')}
            className="hidden md:block bg-[#5A3E2B] text-white px-6 py-3 rounded-lg hover:bg-[#4A2E1B] transition"
          >
            Demander une consultation
          </button>

          {/* Mobile menu button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-[#5A3E2B]">
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4">
            <button onClick={() => { navigateTo('accueil'); setIsMenuOpen(false); }} className="block w-full text-left py-2 text-gray-600">Accueil</button>
            <button onClick={() => { navigateTo('services'); setIsMenuOpen(false); }} className="block w-full text-left py-2 text-gray-600">Services</button>
            <button onClick={() => { navigateTo('apropos'); setIsMenuOpen(false); }} className="block w-full text-left py-2 text-gray-600">À propos</button>
            <button onClick={() => { navigateTo('projets'); setIsMenuOpen(false); }} className="block w-full text-left py-2 text-gray-600">Projets</button>
            <button onClick={() => { navigateTo('contact'); setIsMenuOpen(false); }} className="block w-full text-left py-2 text-gray-600">Contact</button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;