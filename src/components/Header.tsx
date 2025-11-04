import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredDropdown, setHoveredDropdown] = useState<string | null>(null);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup on unmount
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Clear timeout on unmount
  useEffect(() => {
    return () => {
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  const navigation = [
    { name: t('nav.home'), href: '/', hasDropdown: false },
    { 
      name: t('nav.projects'), 
      href: '/projects', 
      hasDropdown: true,
      dropdownItems: [
        { name: t('projects.type.residential'), href: '/projects', filter: 'residential' },
        { name: t('projects.type.commercial'), href: '/projects', filter: 'commercial' },
        { name: t('projects.type.competition'), href: '/projects', filter: 'competition' },
      ]
    },
    { name: t('nav.services'), href: '/services', hasDropdown: false },
    { name: t('nav.news'), href: '/news', hasDropdown: false },
    { name: t('nav.contact'), href: '/contact', hasDropdown: false },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr');
  };

  const handleMouseEnter = (itemName: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setHoveredDropdown(itemName);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setHoveredDropdown(null);
    }, 150);
  };

  const handleDropdownClick = (filter: string) => {
    setHoveredDropdown(null);
  };

  const handleMobileMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMobileMenuClose = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled 
          ? 'bg-luxury-navy-900/95 backdrop-blur-xl shadow-2xl' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            
            {/* Luxury Logo Section */}
            <Link to="/" className="flex items-center space-x-4 group relative">
              <div className="relative">
                {/* Luxury animated background with gold gradient */}
                <div className="absolute inset-0 w-14 h-14 bg-gradient-to-br from-luxury-gold-400 via-luxury-gold-500 to-luxury-gold-600 rounded-xl rotate-45 group-hover:rotate-[225deg] transition-all duration-700 ease-out shadow-luxury group-hover:shadow-gold animate-luxury-glow"></div>
                
                {/* Inner luxury accent */}
                <div className="absolute inset-1 w-12 h-12 bg-gradient-to-br from-luxury-champagne-300 to-luxury-champagne-400 rounded-lg rotate-45 group-hover:rotate-[225deg] transition-all duration-700 ease-out opacity-30"></div>
                
                {/* Logo content */}
                <div className="relative w-14 h-14 flex items-center justify-center">
                  <span className="text-luxury-navy-950 font-bold text-2xl transform group-hover:scale-110 transition-transform duration-300 luxury-heading">M</span>
                </div>
                
                {/* Luxury floating particles effect */}
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-luxury-champagne-300 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300"></div>
                <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-luxury-gold-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500"></div>
                <div className="absolute top-1 left-1 w-1 h-1 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-opacity duration-700"></div>
              </div>
              
              <div className="flex flex-col">
                <span className="text-white font-bold text-xl group-hover:text-luxury-gold-400 transition-colors duration-300 tracking-tight luxury-heading">
                  Marie Dubois
                </span>
                <span className="text-luxury-gold-400 text-xs font-medium opacity-80 group-hover:opacity-100 transition-opacity duration-300 tracking-[0.2em] luxury-subheading">
                  ARCHITECTE
                </span>
              </div>
            </Link>

            {/* Desktop Navigation with Luxury Styling */}
            <nav className="hidden lg:flex items-center">
              {/* Navigation Links */}
              <div className="flex items-center space-x-1 bg-luxury-navy-800/60 backdrop-blur-sm rounded-full px-3 py-3 border border-luxury-gold/20 shadow-luxury">
                {navigation.map((item, index) => (
                  <div key={item.href} className="relative group">
                    {item.hasDropdown ? (
                      <div 
                        className="relative"
                        onMouseEnter={() => handleMouseEnter(item.name)}
                        onMouseLeave={handleMouseLeave}
                      >
                        <Link
                          to={item.href}
                          className={`flex items-center px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 relative overflow-hidden group luxury-subheading ${
                            location.pathname === item.href || location.pathname.startsWith(item.href + '/')
                              ? 'text-luxury-navy-950 bg-gradient-to-r from-luxury-gold-400 to-luxury-gold-500 shadow-gold' 
                              : 'text-luxury-platinum-300 hover:text-white hover:bg-luxury-navy-700/50'
                          }`}
                        >
                          {/* Luxury animated background */}
                          <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold-400 to-luxury-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
                          
                          <span className="relative z-10 group-hover:text-luxury-navy-950 transition-colors duration-300">
                            {item.name}
                          </span>
                          <ChevronDown className={`ml-1.5 w-3 h-3 relative z-10 transition-transform duration-300 ${
                            hoveredDropdown === item.name ? 'rotate-180' : ''
                          }`} />
                        </Link>
                        
                        {/* Luxury Dropdown Menu */}
                        <div className={`absolute top-full left-0 mt-3 w-64 bg-luxury-navy-800/95 backdrop-blur-xl rounded-xl border border-luxury-gold/20 shadow-2xl transition-all duration-300 ${
                          hoveredDropdown === item.name 
                            ? 'opacity-100 visible translate-y-0' 
                            : 'opacity-0 invisible -translate-y-2'
                        }`}>
                          <div className="py-3">
                            {item.dropdownItems?.map((dropdownItem, dropdownIndex) => (
                              <Link
                                key={dropdownItem.filter || dropdownItem.href}
                                to={dropdownItem.href}
                                state={{ filter: dropdownItem.filter }}
                                onClick={() => handleDropdownClick(dropdownItem.filter || '')}
                                className="block px-5 py-3 text-sm text-luxury-platinum-300 hover:text-luxury-gold-400 hover:bg-luxury-navy-700/50 transition-all duration-200 group luxury-body"
                                style={{ animationDelay: `${dropdownIndex * 50}ms` }}
                              >
                                <div className="flex items-center">
                                  <div className="w-1.5 h-1.5 bg-luxury-gold-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                                  {dropdownItem.name}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <Link
                        to={item.href}
                        className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 relative overflow-hidden group luxury-subheading ${
                          location.pathname === item.href
                            ? 'text-luxury-navy-950 bg-gradient-to-r from-luxury-gold-400 to-luxury-gold-500 shadow-gold' 
                            : 'text-luxury-platinum-300 hover:text-white hover:bg-luxury-navy-700/50'
                        }`}
                      >
                        {/* Luxury animated background */}
                        <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold-400 to-luxury-gold-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
                        
                        <span className="relative z-10 group-hover:text-luxury-navy-950 transition-colors duration-300">
                          {item.name}
                        </span>
                      </Link>
                    )}
                  </div>
                ))}
              </div>
              
              {/* Luxury Language Toggle */}
              <div className="ml-4">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center space-x-2 px-4 py-2.5 bg-luxury-navy-800/60 backdrop-blur-sm text-luxury-platinum-300 hover:text-luxury-gold-400 rounded-full border border-luxury-gold/20 hover:border-luxury-gold/40 transition-all duration-300 hover:scale-105 group shadow-luxury"
                >
                  <Globe className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
                  <span className="text-sm font-medium luxury-subheading">{language.toUpperCase()}</span>
                </button>
              </div>
            </nav>

            {/* Mobile Menu Button with Luxury Styling */}
            <div className="lg:hidden flex items-center space-x-3">
              <button
                onClick={toggleLanguage}
                className="p-2.5 text-luxury-platinum-300 hover:text-luxury-gold-400 transition-all duration-300 hover:scale-110 bg-luxury-navy-800/60 backdrop-blur-sm rounded-full border border-luxury-gold/20"
              >
                <Globe className="w-5 h-5" />
              </button>
              
              <button
                onClick={handleMobileMenuToggle}
                className="relative p-3 text-luxury-platinum-300 hover:text-white transition-all duration-300 bg-luxury-navy-800/60 backdrop-blur-sm rounded-full border border-luxury-gold/20 hover:border-luxury-gold/40 group"
              >
                {/* Properly centered hamburger/close icon */}
                <div className="relative w-6 h-6 flex items-center justify-center">
                  <Menu className={`absolute w-6 h-6 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
                  }`} />
                  <X className={`absolute w-6 h-6 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-75'
                  }`} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Luxury Mobile Navigation - Separate component with proper positioning */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 pointer-events-none">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-luxury-navy-950/80 backdrop-blur-sm pointer-events-auto"
            onClick={handleMobileMenuClose}
          />
          
          {/* Mobile Menu */}
          <div className="absolute top-20 left-0 right-0 bg-luxury-navy-900/98 backdrop-blur-xl border-t border-luxury-gold/20 shadow-2xl pointer-events-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="py-8 max-h-[calc(100vh-120px)] overflow-y-auto">
                <div className="space-y-2">
                  {navigation.map((item, index) => (
                    <div key={item.href}>
                      <Link
                        to={item.href}
                        onClick={handleMobileMenuClose}
                        className={`block px-6 py-4 text-lg font-medium rounded-xl transition-all duration-300 transform hover:translate-x-2 group luxury-subheading ${
                          location.pathname === item.href 
                            ? 'text-luxury-navy-950 bg-gradient-to-r from-luxury-gold-400 to-luxury-gold-500 shadow-gold' 
                            : 'text-luxury-platinum-300 hover:text-white hover:bg-luxury-navy-800/50'
                        }`}
                        style={{ 
                          animationDelay: `${index * 100}ms`,
                          animation: isMenuOpen ? 'fadeInLeft 0.5s ease-out forwards' : 'none'
                        }}
                      >
                        <span className="group-hover:text-luxury-gold-400 transition-colors duration-300">
                          {item.name}
                        </span>
                      </Link>
                      
                      {/* Mobile Dropdown Items with Luxury Styling */}
                      {item.hasDropdown && item.dropdownItems && (
                        <div className="ml-6 mt-3 space-y-1">
                          {item.dropdownItems.map((dropdownItem, dropdownIndex) => (
                            <Link
                              key={dropdownItem.filter || dropdownItem.href}
                              to={dropdownItem.href}
                              state={{ filter: dropdownItem.filter }}
                              onClick={handleMobileMenuClose}
                              className="block px-4 py-3 text-base text-luxury-platinum-400 hover:text-luxury-gold-400 hover:bg-luxury-navy-800/30 rounded-lg transition-all duration-200 luxury-body"
                            >
                              • {dropdownItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;