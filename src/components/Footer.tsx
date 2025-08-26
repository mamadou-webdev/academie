import React from 'react';
import { Radius as Stadium, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Stadium className="h-8 w-8 text-green-400" />
              <span className="font-bold text-xl">Académie Mamadou Bobo Bah</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Notre académie forme les futurs champions du football. Avec des entraîneurs 
              professionnels et des installations de qualité, nous développons le potentiel 
              de chaque joueur sous la direction de Mamadou Bobo Bah.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-green-400 transition-colors">Accueil</a></li>
              <li><a href="/teams" className="text-gray-300 hover:text-green-400 transition-colors">Équipes</a></li>
              <li><a href="/registration" className="text-gray-300 hover:text-green-400 transition-colors">Inscription</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-green-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-gray-300">
                <MapPin className="h-4 w-4 text-green-400" />
                <span className="text-sm">Conakry, Guinée</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Phone className="h-4 w-4 text-green-400" />
                <span className="text-sm">+224 629 580 296</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <Mail className="h-4 w-4 text-green-400" />
                <span className="text-sm">mamadoubobob457@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Académie Mamadou Bobo Bah. Tous droits réservés.
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              Excellence • Passion • Développement
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;