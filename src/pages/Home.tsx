import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Building, Download, BookOpen } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { projects } from '../data/projects';

const Home: React.FC = () => {
  const { t, language } = useLanguage();
  const featuredProjects = projects.filter(project => project.featured);
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      name: 'Jean Laurent',
      role: 'PDG, TechCorp',
      text: {
        fr: "Marie a su créer un espace de travail innovant qui reflète parfaitement nos valeurs d'entreprise.",
        en: "Marie created an innovative workspace that perfectly reflects our company values."
      }
    },
    {
      name: 'Sophie Martin',
      role: 'Propriétaire',
      text: {
        fr: "Notre maison passive dépasse toutes nos attentes. Un travail d'architecte exceptionnel.",
        en: "Our passive house exceeds all our expectations. Exceptional architectural work."
      }
    }
  ];

  return (
    <div className="luxury-bg">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          ref={heroRef}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-[20s] ease-out"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-navy-900/50 via-luxury-navy-900/70 to-luxury-navy-900/90"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up opacity-0 animation-delay-300 luxury-heading">
            {t('home.hero.title')}
          </h1>
          <p className="text-xl md:text-2xl text-luxury-platinum-300 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up opacity-0 animation-delay-600 luxury-body">
            {t('home.hero.subtitle')}
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-luxury-gold-500 to-luxury-gold-600 text-luxury-navy-950 font-semibold rounded-lg hover:from-luxury-gold-400 hover:to-luxury-gold-500 transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fade-in-up opacity-0 animation-delay-900 group luxury-subheading"
          >
            {t('home.hero.cta')}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-20 bg-luxury-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-on-scroll opacity-0 transform translate-x-[-50px]">
              <div className="relative group">
                <img
                  src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg"
                  alt="Marie Dubois"
                  className="w-full h-96 object-cover rounded-lg shadow-xl group-hover:shadow-2xl transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy-900/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            </div>
            <div className="animate-on-scroll opacity-0 transform translate-x-[50px]">
              <h2 className="text-4xl font-bold text-white mb-4 luxury-heading">{t('home.bio.title')}</h2>
              <p className="text-luxury-gold-400 text-lg mb-6 luxury-subheading">{t('home.bio.subtitle')}</p>
              <p className="text-luxury-platinum-300 text-lg leading-relaxed mb-8 luxury-body">
                {t('home.bio.text')}
              </p>
              <div ref={statsRef} className="grid grid-cols-3 gap-6">
                <div className="text-center group">
                  <Building className="w-8 h-8 text-luxury-gold-400 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-2xl font-bold text-white counter luxury-heading" data-target="50">0</div>
                  <div className="text-luxury-platinum-400 text-sm luxury-body">{t('home.stats.projects')}</div>
                </div>
                <div className="text-center group">
                  <Users className="w-8 h-8 text-luxury-gold-400 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-2xl font-bold text-white counter luxury-heading" data-target="200">0</div>
                  <div className="text-luxury-platinum-400 text-sm luxury-body">{t('home.stats.clients')}</div>
                </div>
                <div className="text-center group">
                  <Award className="w-8 h-8 text-luxury-gold-400 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-2xl font-bold text-white counter luxury-heading" data-target="8">0</div>
                  <div className="text-luxury-platinum-400 text-sm luxury-body">{t('home.stats.awards')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-luxury-navy-900 relative overflow-hidden">
        <div className="absolute inset-0 luxury-pattern opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16 animate-on-scroll opacity-0">
            <h2 className="text-4xl font-bold text-white mb-4 luxury-heading">{t('about.title')}</h2>
            <div className="w-24 h-1 bg-luxury-gold-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Biography */}
            <div className="bg-luxury-navy-800/60 backdrop-blur-sm rounded-xl p-8 border border-luxury-gold/20 hover:border-luxury-gold/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group animate-on-scroll opacity-0">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center group-hover:text-luxury-gold-400 transition-colors duration-300 luxury-heading">
                <BookOpen className="w-6 h-6 text-luxury-gold-400 mr-3 group-hover:scale-110 transition-transform duration-300" />
                {t('about.biography')}
              </h3>
              <p className="text-luxury-platinum-300 text-lg leading-relaxed mb-6 group-hover:text-white transition-colors duration-300 luxury-body">
                {t('about.bio.text')}
              </p>
              <p className="text-luxury-platinum-300 text-lg leading-relaxed group-hover:text-white transition-colors duration-300 luxury-body">
                {t('about.bio.extended')}
              </p>
            </div>

            {/* Approach */}
            <div className="bg-luxury-navy-800/60 backdrop-blur-sm rounded-xl p-8 border border-luxury-gold/20 hover:border-luxury-gold/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group animate-on-scroll opacity-0" style={{ animationDelay: '200ms' }}>
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center group-hover:text-luxury-gold-400 transition-colors duration-300 luxury-heading">
                <Users className="w-6 h-6 text-luxury-gold-400 mr-3 group-hover:scale-110 transition-transform duration-300" />
                {t('about.approach')}
              </h3>
              <p className="text-luxury-platinum-300 text-lg leading-relaxed mb-6 group-hover:text-white transition-colors duration-300 luxury-body">
                {t('about.approach.text')}
              </p>
              <div className="grid grid-cols-1 gap-4">
                <div className="bg-luxury-navy-700/50 p-4 rounded-lg hover:bg-luxury-navy-600/50 transition-all duration-300 hover:scale-105 group/card">
                  <h4 className="text-white font-semibold mb-2 group-hover/card:text-luxury-gold-400 transition-colors duration-300 luxury-subheading">{t('about.approach.listen')}</h4>
                  <p className="text-luxury-platinum-300 text-sm group-hover/card:text-white transition-colors duration-300 luxury-body">
                    {t('about.approach.listen.desc')}
                  </p>
                </div>
                <div className="bg-luxury-navy-700/50 p-4 rounded-lg hover:bg-luxury-navy-600/50 transition-all duration-300 hover:scale-105 group/card">
                  <h4 className="text-white font-semibold mb-2 group-hover/card:text-luxury-gold-400 transition-colors duration-300 luxury-subheading">{t('about.approach.innovation')}</h4>
                  <p className="text-luxury-platinum-300 text-sm group-hover/card:text-white transition-colors duration-300 luxury-body">
                    {t('about.approach.innovation.desc')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA to full About page */}
          <div className="text-center mt-12 animate-on-scroll opacity-0" style={{ animationDelay: '400ms' }}>
            <Link
              to="/about"
              className="inline-flex items-center px-6 py-3 border-2 border-luxury-gold-400 text-luxury-gold-400 font-semibold rounded-lg hover:bg-luxury-gold-400 hover:text-luxury-navy-950 transition-all duration-300 hover:scale-105 group luxury-subheading"
            >
              <Download className="mr-2 w-4 h-4 group-hover:animate-bounce" />
              {t('about.download.cv')}
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-luxury-navy-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll opacity-0">
            <h2 className="text-4xl font-bold text-white mb-4 luxury-heading">{t('home.featured.title')}</h2>
            <div className="w-24 h-1 bg-luxury-gold-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group bg-luxury-navy-800 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 animate-on-scroll opacity-0"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-navy-900/80 via-transparent to-transparent"></div>
                  <div className="absolute inset-0 bg-luxury-gold-500/0 group-hover:bg-luxury-gold-500/10 transition-colors duration-300"></div>
                  <div className="absolute bottom-4 left-4 right-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-luxury-gold-400 transition-colors duration-300 luxury-heading">{project.title}</h3>
                    <p className="text-luxury-platinum-300 text-sm opacity-80 group-hover:opacity-100 transition-opacity duration-300 luxury-body">{project.location} • {project.year}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12 animate-on-scroll opacity-0">
            <Link
              to="/projects"
              className="inline-flex items-center px-6 py-3 border-2 border-luxury-gold-400 text-luxury-gold-400 font-semibold rounded-lg hover:bg-luxury-gold-400 hover:text-luxury-navy-950 transition-all duration-300 hover:scale-105 group luxury-subheading"
            >
              {t('home.view.all.projects')}
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-luxury-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-l from-luxury-gold/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16 animate-on-scroll opacity-0">
            <h2 className="text-4xl font-bold text-white mb-4 luxury-heading">{t('home.testimonials.title')}</h2>
            <div className="w-24 h-1 bg-luxury-gold-500 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="bg-luxury-navy-900 p-8 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-on-scroll opacity-0 group"
                style={{ animationDelay: `${index * 300}ms` }}
              >
                <div className="relative">
                  <div className="text-6xl text-luxury-gold-400/20 font-serif absolute -top-4 -left-2">"</div>
                  <p className="text-luxury-platinum-300 text-lg mb-6 italic relative z-10 group-hover:text-white transition-colors duration-300 luxury-body">
                    {testimonial.text[language]}
                  </p>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-luxury-gold-500 rounded-full flex items-center justify-center mr-4">
                    <span className="text-luxury-navy-950 font-bold text-lg luxury-heading">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-white group-hover:text-luxury-gold-400 transition-colors duration-300 luxury-subheading">{testimonial.name}</div>
                    <div className="text-luxury-gold-400 text-sm luxury-body">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;