import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 text-gray-300 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="group">
            <h3 className="text-lg font-semibold text-white mb-4 group-hover:text-amber-400 transition-colors duration-300">{t('contact.info.title')}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 group/item">
                <MapPin className="w-4 h-4 text-amber-400 group-hover/item:scale-110 transition-transform duration-300" />
                <span className="text-sm group-hover/item:text-white transition-colors duration-300">123 Rue de l'Architecture, 75001 Paris</span>
              </div>
              <div className="flex items-center space-x-3 group/item">
                <Phone className="w-4 h-4 text-amber-400 group-hover/item:scale-110 transition-transform duration-300" />
                <span className="text-sm group-hover/item:text-white transition-colors duration-300">+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-3 group/item">
                <Mail className="w-4 h-4 text-amber-400 group-hover/item:scale-110 transition-transform duration-300" />
                <span className="text-sm group-hover/item:text-white transition-colors duration-300">marie.dubois@architecte.fr</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="group">
            <h3 className="text-lg font-semibold text-white mb-4 group-hover:text-amber-400 transition-colors duration-300">Navigation</h3>
            <div className="space-y-2">
              <Link to="/projects" className="block text-sm hover:text-amber-400 transition-all duration-300 hover:translate-x-2">
                {t('nav.projects')}
              </Link>
              <Link to="/about" className="block text-sm hover:text-amber-400 transition-all duration-300 hover:translate-x-2">
                {t('nav.about')}
              </Link>
              <Link to="/services" className="block text-sm hover:text-amber-400 transition-all duration-300 hover:translate-x-2">
                {t('nav.services')}
              </Link>
              <Link to="/contact" className="block text-sm hover:text-amber-400 transition-all duration-300 hover:translate-x-2">
                {t('nav.contact')}
              </Link>
            </div>
          </div>

          {/* Social Links */}
          <div className="group">
            <h3 className="text-lg font-semibold text-white mb-4 group-hover:text-amber-400 transition-colors duration-300">{t('footer.follow')}</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-all duration-300 hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-all duration-300 hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-amber-400 transition-all duration-300 hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;