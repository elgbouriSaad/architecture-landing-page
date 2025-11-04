import React, { useState } from 'react';
import { Download, Award, BookOpen, Users, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const About: React.FC = () => {
  const { t, language } = useLanguage();
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const awards = [
    {
      year: '2023',
      title: 'Prix de l\'Architecture Durable',
      organization: 'Institut Français d\'Architecture'
    },
    {
      year: '2022',
      title: 'Mention Spéciale - Habitat Innovant',
      organization: 'Ordre des Architectes'
    },
    {
      year: '2021',
      title: 'Lauréate Jeune Architecte',
      organization: 'Académie d\'Architecture'
    }
  ];

  const handleDownloadCV = async () => {
    setIsDownloading(true);
    
    // Simulate download process
    setTimeout(() => {
      // Create a sample CV content
      const cvContent = `
MARIE DUBOIS - ARCHITECTE DPLG

FORMATION
2015 - École Nationale Supérieure d'Architecture de Paris
2013 - Master en Architecture Durable

EXPÉRIENCE
2015-2023 - Architecte indépendante
2013-2015 - Architecte junior chez Studio Moderne

PROJETS REMARQUABLES
- Villa Moderne Cannes (2023)
- Centre Culturel Lyon (2022)
- Loft Industriel Paris (2023)

DISTINCTIONS
- Prix de l'Architecture Durable 2023
- Mention Spéciale Habitat Innovant 2022
- Lauréate Jeune Architecte 2021

CONTACT
Email: marie.dubois@architecte.fr
Téléphone: +33 1 23 45 67 89
Adresse: 123 Rue de l'Architecture, 75001 Paris
      `;

      const blob = new Blob([cvContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Marie_Dubois_CV_${language.toUpperCase()}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      setIsDownloading(false);
      setDownloadComplete(true);
      
      setTimeout(() => {
        setDownloadComplete(false);
      }, 3000);
    }, 2000);
  };

  return (
    <div className="bg-slate-900 min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-6">{t('about.title')}</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Left Column - Photo */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 animate-fade-in-left">
              <div className="relative group">
                <img
                  src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg"
                  alt="Marie Dubois"
                  className="w-full h-96 object-cover rounded-lg shadow-xl mb-6 group-hover:shadow-2xl transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="text-center">
                <button 
                  onClick={handleDownloadCV}
                  disabled={isDownloading}
                  className="inline-flex items-center px-6 py-3 bg-amber-500 text-slate-900 font-semibold rounded-lg hover:bg-amber-400 transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isDownloading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-slate-900 mr-2"></div>
                      {language === 'fr' ? 'Téléchargement...' : 'Downloading...'}
                    </>
                  ) : downloadComplete ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      {language === 'fr' ? 'Téléchargé !' : 'Downloaded!'}
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                      {t('about.download.cv')}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Biography */}
            <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-all duration-300 animate-fade-in-right group">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center group-hover:text-amber-400 transition-colors duration-300">
                <BookOpen className="w-6 h-6 text-amber-400 mr-3 group-hover:scale-110 transition-transform duration-300" />
                {t('about.biography')}
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6 group-hover:text-white transition-colors duration-300">
                {t('about.bio.text')}
              </p>
              <p className="text-gray-300 text-lg leading-relaxed group-hover:text-white transition-colors duration-300">
                {t('about.bio.extended')}
              </p>
            </div>

            {/* Approach */}
            <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-all duration-300 animate-fade-in-right group" style={{ animationDelay: '200ms' }}>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center group-hover:text-amber-400 transition-colors duration-300">
                <Users className="w-6 h-6 text-amber-400 mr-3 group-hover:scale-110 transition-transform duration-300" />
                {t('about.approach')}
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-6 group-hover:text-white transition-colors duration-300">
                {t('about.approach.text')}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-700 p-6 rounded-lg hover:bg-slate-600 transition-all duration-300 hover:scale-105 group/card">
                  <h3 className="text-white font-semibold mb-3 group-hover/card:text-amber-400 transition-colors duration-300">{t('about.approach.listen')}</h3>
                  <p className="text-gray-300 text-sm group-hover/card:text-white transition-colors duration-300">
                    {t('about.approach.listen.desc')}
                  </p>
                </div>
                <div className="bg-slate-700 p-6 rounded-lg hover:bg-slate-600 transition-all duration-300 hover:scale-105 group/card">
                  <h3 className="text-white font-semibold mb-3 group-hover/card:text-amber-400 transition-colors duration-300">{t('about.approach.innovation')}</h3>
                  <p className="text-gray-300 text-sm group-hover/card:text-white transition-colors duration-300">
                    {t('about.approach.innovation.desc')}
                  </p>
                </div>
                <div className="bg-slate-700 p-6 rounded-lg hover:bg-slate-600 transition-all duration-300 hover:scale-105 group/card">
                  <h3 className="text-white font-semibold mb-3 group-hover/card:text-amber-400 transition-colors duration-300">{t('about.approach.context')}</h3>
                  <p className="text-gray-300 text-sm group-hover/card:text-white transition-colors duration-300">
                    {t('about.approach.context.desc')}
                  </p>
                </div>
                <div className="bg-slate-700 p-6 rounded-lg hover:bg-slate-600 transition-all duration-300 hover:scale-105 group/card">
                  <h3 className="text-white font-semibold mb-3 group-hover/card:text-amber-400 transition-colors duration-300">{t('about.approach.quality')}</h3>
                  <p className="text-gray-300 text-sm group-hover/card:text-white transition-colors duration-300">
                    {t('about.approach.quality.desc')}
                  </p>
                </div>
              </div>
            </div>

            {/* Awards */}
            <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-all duration-300 animate-fade-in-right group" style={{ animationDelay: '400ms' }}>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center group-hover:text-amber-400 transition-colors duration-300">
                <Award className="w-6 h-6 text-amber-400 mr-3 group-hover:scale-110 transition-transform duration-300" />
                {t('about.awards')}
              </h2>
              <div className="space-y-4">
                {awards.map((award, index) => (
                  <div 
                    key={index} 
                    className="flex items-start space-x-4 p-4 bg-slate-700 rounded-lg hover:bg-slate-600 transition-all duration-300 hover:scale-105 hover:shadow-lg group/award"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="text-amber-400 font-bold text-lg min-w-[60px] group-hover/award:scale-110 transition-transform duration-300">
                      {award.year}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1 group-hover/award:text-amber-400 transition-colors duration-300">{award.title}</h3>
                      <p className="text-gray-400 text-sm group-hover/award:text-white transition-colors duration-300">{award.organization}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;