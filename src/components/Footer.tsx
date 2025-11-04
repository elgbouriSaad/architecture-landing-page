import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-luxury-navy-950 text-luxury-platinum-300 relative overflow-hidden">
      {/* Luxury background pattern */}
      <div className="absolute inset-0 luxury-pattern opacity-30"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold/5 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Contact Info with Luxury Styling */}
          <div className="group">
            <h3 className="text-xl font-semibold text-white mb-6 group-hover:text-luxury-gold-400 transition-colors duration-300 luxury-heading">
              {t('contact.info.title')}
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 group/item">
                <div className="p-2 bg-luxury-gold-500/20 rounded-lg group-hover/item:bg-luxury-gold-500/30 transition-colors duration-300">
                  <MapPin className="w-5 h-5 text-luxury-gold-400 group-hover/item:scale-110 transition-transform duration-300" />
                </div>
                <span className="text-sm group-hover/item:text-white transition-colors duration-300 luxury-body">
                  123 Rue de l'Architecture, 75001 Paris
                </span>
              </div>
              <div className="flex items-center space-x-4 group/item">
                <div className="p-2 bg-luxury-gold-500/20 rounded-lg group-hover/item:bg-luxury-gold-500/30 transition-colors duration-300">
                  <Phone className="w-5 h-5 text-luxury-gold-400 group-hover/item:scale-110 transition-transform duration-300" />
                </div>
                <span className="text-sm group-hover/item:text-white transition-colors duration-300 luxury-body">
                  +33 1 23 45 67 89
                </span>
              </div>
              <div className="flex items-center space-x-4 group/item">
                <div className="p-2 bg-luxury-gold-500/20 rounded-lg group-hover/item:bg-luxury-gold-500/30 transition-colors duration-300">
                  <Mail className="w-5 h-5 text-luxury-gold-400 group-hover/item:scale-110 transition-transform duration-300" />
                </div>
                <span className="text-sm group-hover/item:text-white transition-colors duration-300 luxury-body">
                  marie.dubois@architecte.fr
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links with Luxury Styling */}
          <div className="group">
            <h3 className="text-xl font-semibold text-white mb-6 group-hover:text-luxury-gold-400 transition-colors duration-300 luxury-heading">
              Navigation
            </h3>
            <div className="space-y-3">
              <Link 
                to="/projects" 
                className="block text-sm hover:text-luxury-gold-400 transition-all duration-300 hover:translate-x-2 luxury-body group/link"
              >
                <span className="relative">
                  {t('nav.projects')}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-luxury-gold-400 transition-all duration-300 group-hover/link:w-full"></span>
                </span>
              </Link>
              <Link 
                to="/about" 
                className="block text-sm hover:text-luxury-gold-400 transition-all duration-300 hover:translate-x-2 luxury-body group/link"
              >
                <span className="relative">
                  {t('nav.about')}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-luxury-gold-400 transition-all duration-300 group-hover/link:w-full"></span>
                </span>
              </Link>
              <Link 
                to="/services" 
                className="block text-sm hover:text-luxury-gold-400 transition-all duration-300 hover:translate-x-2 luxury-body group/link"
              >
                <span className="relative">
                  {t('nav.services')}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-luxury-gold-400 transition-all duration-300 group-hover/link:w-full"></span>
                </span>
              </Link>
              <Link 
                to="/contact" 
                className="block text-sm hover:text-luxury-gold-400 transition-all duration-300 hover:translate-x-2 luxury-body group/link"
              >
                <span className="relative">
                  {t('nav.contact')}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-luxury-gold-400 transition-all duration-300 group-hover/link:w-full"></span>
                </span>
              </Link>
            </div>
          </div>

          {/* Social Links with Luxury Styling */}
          <div className="group">
            <h3 className="text-xl font-semibold text-white mb-6 group-hover:text-luxury-gold-400 transition-colors duration-300 luxury-heading">
              {t('footer.follow')}
            </h3>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="p-3 bg-luxury-gold-500/20 rounded-lg text-luxury-platinum-400 hover:text-luxury-gold-400 hover:bg-luxury-gold-500/30 transition-all duration-300 hover:scale-110 group/social"
              >
                <Linkedin className="w-6 h-6 group-hover/social:rotate-12 transition-transform duration-300" />
              </a>
              <a 
                href="#" 
                className="p-3 bg-luxury-gold-500/20 rounded-lg text-luxury-platinum-400 hover:text-luxury-gold-400 hover:bg-luxury-gold-500/30 transition-all duration-300 hover:scale-110 group/social"
              >
                <Twitter className="w-6 h-6 group-hover/social:rotate-12 transition-transform duration-300" />
              </a>
              <a 
                href="#" 
                className="p-3 bg-luxury-gold-500/20 rounded-lg text-luxury-platinum-400 hover:text-luxury-gold-400 hover:bg-luxury-gold-500/30 transition-all duration-300 hover:scale-110 group/social"
              >
                <Instagram className="w-6 h-6 group-hover/social:rotate-12 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>

        {/* Luxury Divider */}
        <div className="luxury-divider mt-12 mb-8"></div>

        <div className="text-center">
          <p className="text-sm text-luxury-platinum-400 luxury-body">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;