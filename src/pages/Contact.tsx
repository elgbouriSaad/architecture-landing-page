import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 4000);
    }, 2000);
  };

  return (
    <div className="bg-slate-900 min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-6">{t('contact.title')}</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Contact Form */}
          <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-all duration-300 animate-on-scroll opacity-0 group">
            <h2 className="text-2xl font-bold text-white mb-6 group-hover:text-amber-400 transition-colors duration-300">{t('contact.form.title')}</h2>
            
            {isSubmitted ? (
              <div className="text-center py-12 animate-fade-in-up">
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4 animate-bounce" />
                <h3 className="text-xl font-semibold text-white mb-2">{t('contact.form.success.title')}</h3>
                <p className="text-gray-300">
                  {t('contact.form.success.message')}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="group">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2 group-hover:text-amber-400 transition-colors duration-300">
                    {t('contact.form.name')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all duration-300 hover:bg-slate-600"
                  />
                </div>
                
                <div className="group">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2 group-hover:text-amber-400 transition-colors duration-300">
                    {t('contact.form.email')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all duration-300 hover:bg-slate-600"
                  />
                </div>
                
                <div className="group">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2 group-hover:text-amber-400 transition-colors duration-300">
                    {t('contact.form.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    required
                    className="w-full px-4 py-3 bg-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all duration-300 resize-none hover:bg-slate-600"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center px-6 py-3 bg-amber-500 text-slate-900 font-semibold rounded-lg hover:bg-amber-400 transition-all duration-300 hover:scale-105 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-slate-900 mr-2"></div>
                      {t('common.loading')}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                      {t('contact.form.send')}
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-all duration-300 animate-on-scroll opacity-0 group" style={{ animationDelay: '200ms' }}>
              <h2 className="text-2xl font-bold text-white mb-6 group-hover:text-amber-400 transition-colors duration-300">{t('contact.info.title')}</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 group/item">
                  <MapPin className="w-6 h-6 text-amber-400 mt-1 group-hover/item:scale-110 transition-transform duration-300" />
                  <div>
                    <h3 className="text-white font-semibold mb-1 group-hover/item:text-amber-400 transition-colors duration-300">{t('contact.info.address')}</h3>
                    <p className="text-gray-300 group-hover/item:text-white transition-colors duration-300">
                      123 Rue de l'Architecture<br />
                      75001 Paris, France
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 group/item">
                  <Phone className="w-6 h-6 text-amber-400 mt-1 group-hover/item:scale-110 transition-transform duration-300" />
                  <div>
                    <h3 className="text-white font-semibold mb-1 group-hover/item:text-amber-400 transition-colors duration-300">{t('contact.info.phone')}</h3>
                    <p className="text-gray-300 group-hover/item:text-white transition-colors duration-300">+33 1 23 45 67 89</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4 group/item">
                  <Mail className="w-6 h-6 text-amber-400 mt-1 group-hover/item:scale-110 transition-transform duration-300" />
                  <div>
                    <h3 className="text-white font-semibold mb-1 group-hover/item:text-amber-400 transition-colors duration-300">{t('contact.info.email')}</h3>
                    <p className="text-gray-300 group-hover/item:text-white transition-colors duration-300">marie.dubois@architecte.fr</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-all duration-300 animate-on-scroll opacity-0 group" style={{ animationDelay: '400ms' }}>
              <h2 className="text-2xl font-bold text-white mb-6 group-hover:text-amber-400 transition-colors duration-300">{t('contact.location.title')}</h2>
              <div className="w-full h-64 bg-slate-700 rounded-lg flex items-center justify-center group-hover:bg-slate-600 transition-colors duration-300">
                <div className="text-center text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  <MapPin className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <p>{t('contact.location.placeholder')}</p>
                  <p className="text-sm">Paris, France</p>
                </div>
              </div>
            </div>

            {/* Office Hours */}
            <div className="bg-slate-800 rounded-lg p-8 hover:bg-slate-700 transition-all duration-300 animate-on-scroll opacity-0 group" style={{ animationDelay: '600ms' }}>
              <h2 className="text-2xl font-bold text-white mb-6 group-hover:text-amber-400 transition-colors duration-300">{t('contact.hours.title')}</h2>
              <div className="space-y-3">
                <div className="flex justify-between group/hour">
                  <span className="text-gray-300 group-hover/hour:text-white transition-colors duration-300">{t('contact.hours.weekdays')}</span>
                  <span className="text-white group-hover/hour:text-amber-400 transition-colors duration-300">9h00 - 18h00</span>
                </div>
                <div className="flex justify-between group/hour">
                  <span className="text-gray-300 group-hover/hour:text-white transition-colors duration-300">{t('contact.hours.saturday')}</span>
                  <span className="text-white group-hover/hour:text-amber-400 transition-colors duration-300">9h00 - 12h00</span>
                </div>
                <div className="flex justify-between group/hour">
                  <span className="text-gray-300 group-hover/hour:text-white transition-colors duration-300">{t('contact.hours.sunday')}</span>
                  <span className="text-gray-500 group-hover/hour:text-gray-400 transition-colors duration-300">{t('contact.hours.closed')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;