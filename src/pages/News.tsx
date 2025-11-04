import React, { useState, useEffect } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { news } from '../data/news';

const News: React.FC = () => {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribed(true);
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail('');
    }, 3000);
  };

  return (
    <div className="bg-slate-900 min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-6">{t('news.title')}</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t('news.subtitle')}
          </p>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {/* Featured Article */}
          <div className="lg:col-span-2 animate-on-scroll opacity-0">
            <article className="bg-slate-800 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative overflow-hidden">
                  <img
                    src={news[0].image}
                    alt={news[0].title[language]}
                    className="w-full h-64 lg:h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-slate-800/50 lg:to-slate-800/80"></div>
                  <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/10 transition-colors duration-300"></div>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center text-amber-400 text-sm mb-4 group-hover:scale-105 transition-transform duration-300">
                    <Calendar className="w-4 h-4 mr-2" />
                    {formatDate(news[0].date)}
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-4 group-hover:text-amber-400 transition-colors duration-300">
                    {news[0].title[language]}
                  </h2>
                  <p className="text-gray-300 mb-6 leading-relaxed group-hover:text-white transition-colors duration-300">
                    {news[0].excerpt[language]}
                  </p>
                  <button className="inline-flex items-center text-amber-400 hover:text-amber-300 font-medium transition-all duration-300 group-hover:translate-x-2">
                    {t('news.read.more')}
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            </article>
          </div>

          {/* Other Articles */}
          {news.slice(1).map((article, index) => (
            <article 
              key={article.id}
              className="bg-slate-800 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group hover:-translate-y-2 animate-on-scroll opacity-0"
              style={{ animationDelay: `${(index + 1) * 200}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title[language]}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/10 transition-colors duration-300"></div>
              </div>
              <div className="p-6">
                <div className="flex items-center text-amber-400 text-sm mb-3 group-hover:scale-105 transition-transform duration-300">
                  <Calendar className="w-4 h-4 mr-2" />
                  {formatDate(article.date)}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-amber-400 transition-colors duration-300">
                  {article.title[language]}
                </h3>
                <p className="text-gray-300 mb-4 text-sm leading-relaxed group-hover:text-white transition-colors duration-300">
                  {article.excerpt[language]}
                </p>
                <button className="inline-flex items-center text-amber-400 hover:text-amber-300 text-sm font-medium transition-all duration-300 group-hover:translate-x-2">
                  {t('news.read.more')}
                  <ArrowRight className="ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/10 rounded-2xl p-12 text-center mb-20 animate-on-scroll opacity-0 hover:from-amber-500/20 hover:to-amber-600/20 transition-all duration-500">
          <h2 className="text-3xl font-bold text-white mb-4">
            {t('news.newsletter.title')}
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
            {t('news.newsletter.subtitle')}
          </p>
          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('news.newsletter.placeholder')}
              required
              className="flex-1 px-4 py-3 bg-slate-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all duration-300"
            />
            <button 
              type="submit"
              className="px-6 py-3 bg-amber-500 text-slate-900 font-semibold rounded-r-lg hover:bg-amber-400 transition-all duration-300 hover:scale-105"
            >
              {isSubscribed ? '✓' : t('news.newsletter.button')}
            </button>
          </form>
          {isSubscribed && (
            <p className="text-green-400 mt-4 animate-fade-in-up">
              {language === 'fr' ? 'Merci pour votre inscription !' : 'Thank you for subscribing!'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default News;