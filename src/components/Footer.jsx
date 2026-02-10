import React from 'react';
import { Linkedin, Send, MapPin, Mail } from 'lucide-react';

const Footer = ({ navigateTo }) => {
  return (
    <footer className="bg-[#5A3E2B] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-8">
          {/* Bachelin Consulting */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-[#00BCD4]">Bachelin Consulting</h3>
            <p className="text-gray-300 mb-4">
              Stratégie d'optimisation et conseil en affaires pour entrepreneurs visionnaires et entreprises ambitieuses.
            </p>
            <div className="flex space-x-3">
              <button className="bg-[#4A2E1B] p-3 rounded-lg hover:bg-[#00BCD4] transition">
                <Linkedin className="w-5 h-5" />
              </button>
              <button className="bg-[#4A2E1B] p-3 rounded-lg hover:bg-[#00BCD4] transition">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Liens Utiles */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#00BCD4]">Liens Utiles</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <button onClick={() => navigateTo('services')} className="hover:text-white transition">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('apropos')} className="hover:text-white transition">
                  À propos
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('projets')} className="hover:text-white transition">
                  Projets
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-white transition">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#00BCD4]">Newsletter</h4>
            <p className="text-gray-300 mb-4">
              Restez informé de nos dernières actualités et insights stratégiques.
            </p>
            <div className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Votre email"
                className="px-4 py-3 rounded-lg bg-[#4A2E1B] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00BCD4]"
              />
              <button className="bg-[#00BCD4] text-white px-6 py-3 rounded-lg hover:bg-[#00A5BB] transition">
                S'abonner
              </button>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-[#4A2E1B] pt-8 mb-8">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-[#00BCD4]" />
              <span className="text-gray-300">Canéjan, Gironde, France</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-[#00BCD4]" />
              <span className="text-gray-300">contact@bachelinconsulting.com</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#4A2E1B] pt-8 text-center">
          <p className="text-white font-bold text-lg mb-2">
            BACHELIN CONSULTING
          </p>
          <p className="text-gray-400 mb-4">
            From ambition to action, connecting you to Africa
          </p>
          <p className="text-gray-500 text-sm">
            © 2025 Bachelin Consulting. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;