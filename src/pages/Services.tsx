import React, { useEffect } from 'react';
import { FileText, Cuboid as Cube, FileCheck, HardHat, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Services: React.FC = () => {
  const { t } = useLanguage();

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

  const services = [
    {
      icon: FileText,
      title: t('services.consultation'),
      description: t('services.consultation.desc'),
      features: [
        t('services.features.feasibility'),
        t('services.features.programming'),
        t('services.features.site.analysis'),
        t('services.features.budget')
      ],
      color: 'text-blue-400'
    },
    {
      icon: Cube,
      title: t('services.design'),
      description: t('services.design.desc'),
      features: [
        t('services.features.sketch'),
        t('services.features.execution'),
        t('services.features.3d'),
        t('services.features.renders')
      ],
      color: 'text-green-400'
    },
    {
      icon: FileCheck,
      title: t('services.permits'),
      description: t('services.permits.desc'),
      features: [
        t('services.features.building.permit'),
        t('services.features.declaration'),
        t('services.features.accessibility'),
        t('services.features.admin.follow')
      ],
      color: 'text-purple-400'
    },
    {
      icon: HardHat,
      title: t('services.supervision'),
      description: t('services.supervision.desc'),
      features: [
        t('services.features.direction'),
        t('services.features.coordination'),
        t('services.features.quality'),
        t('services.features.reception')
      ],
      color: 'text-amber-400'
    }
  ];

  const process = [
    {
      step: '01',
      title: t('services.process.contact'),
      description: t('services.process.contact.desc')
    },
    {
      step: '02',
      title: t('services.process.studies'),
      description: t('services.process.studies.desc')
    },
    {
      step: '03',
      title: t('services.process.design'),
      description: t('services.process.design.desc')
    },
    {
      step: '04',
      title: t('services.process.admin'),
      description: t('services.process.admin.desc')
    },
    {
      step: '05',
      title: t('services.process.construction'),
      description: t('services.process.construction.desc')
    }
  ];

  return (
    <div className="bg-slate-900 min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-6">{t('services.title')}</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index} 
                className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group animate-on-scroll opacity-0"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-slate-700 group-hover:bg-slate-600 transition-all duration-300 group-hover:scale-110`}>
                    <Icon className={`w-6 h-6 ${service.color} group-hover:scale-110 transition-transform duration-300`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-amber-400 transition-colors duration-300">{service.title}</h3>
                    <p className="text-gray-300 mb-6 group-hover:text-white transition-colors duration-300">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li 
                          key={featureIndex} 
                          className="flex items-center text-sm text-gray-400 group-hover:text-gray-300 transition-all duration-300"
                          style={{ transitionDelay: `${featureIndex * 50}ms` }}
                        >
                          <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-3 group-hover:scale-125 transition-transform duration-300"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Process Section */}
        <div className="mb-20">
          <div className="text-center mb-12 animate-on-scroll opacity-0">
            <h2 className="text-3xl font-bold text-white mb-4">{t('services.process.title')}</h2>
            <p className="text-gray-400 text-lg">
              {t('services.process.subtitle')}
            </p>
            <div className="w-24 h-1 bg-amber-500 mx-auto mt-4"></div>
          </div>

          <div className="relative">
            {/* Desktop Process */}
            <div className="hidden md:block">
              <div className="flex items-center justify-between mb-8">
                {process.map((item, index) => (
                  <div key={index} className="flex items-center animate-on-scroll opacity-0" style={{ animationDelay: `${index * 200}ms` }}>
                    <div className="flex flex-col items-center group">
                      <div className="w-12 h-12 bg-amber-500 text-slate-900 rounded-full flex items-center justify-center font-bold text-lg mb-4 group-hover:scale-110 group-hover:bg-amber-400 transition-all duration-300 shadow-lg">
                        {item.step}
                      </div>
                      <div className="text-center max-w-xs">
                        <h3 className="text-white font-semibold mb-2 group-hover:text-amber-400 transition-colors duration-300">{item.title}</h3>
                        <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">{item.description}</p>
                      </div>
                    </div>
                    {index < process.length - 1 && (
                      <ArrowRight className="w-6 h-6 text-amber-400 mx-8 animate-pulse" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Process */}
            <div className="md:hidden space-y-6">
              {process.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-start space-x-4 animate-on-scroll opacity-0 group"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="w-10 h-10 bg-amber-500 text-slate-900 rounded-full flex items-center justify-center font-bold flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2 group-hover:text-amber-400 transition-colors duration-300">{item.title}</h3>
                    <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-300">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 rounded-2xl p-12 text-center mb-20 animate-on-scroll opacity-0 hover:from-amber-500/20 hover:to-amber-600/20 transition-all duration-500">
          <h2 className="text-3xl font-bold text-white mb-4">
            {t('services.cta.title')}
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            {t('services.cta.subtitle')}
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-amber-500 text-slate-900 font-semibold rounded-lg hover:bg-amber-400 transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
          >
            {t('services.cta.button')}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;