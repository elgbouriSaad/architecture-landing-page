import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, User, Square } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { projects } from '../data/projects';
import Lightbox from '../components/Lightbox';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t, language } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="bg-slate-900 min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Projet non trouvé</h1>
          <Link to="/projects" className="text-amber-400 hover:text-amber-300">
            Retour aux projets
          </Link>
        </div>
      </div>
    );
  }

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <div className="bg-slate-900 min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/projects"
          className="inline-flex items-center text-amber-400 hover:text-amber-300 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t('projects.back')}
        </Link>

        {/* Project Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-white mb-6">{project.title}</h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center text-gray-300">
              <Calendar className="w-5 h-5 text-amber-400 mr-3" />
              <div>
                <div className="text-sm text-gray-400">{t('projects.year')}</div>
                <div className="font-medium">{project.year}</div>
              </div>
            </div>
            <div className="flex items-center text-gray-300">
              <MapPin className="w-5 h-5 text-amber-400 mr-3" />
              <div>
                <div className="text-sm text-gray-400">{t('projects.location')}</div>
                <div className="font-medium">{project.location}</div>
              </div>
            </div>
            <div className="flex items-center text-gray-300">
              <User className="w-5 h-5 text-amber-400 mr-3" />
              <div>
                <div className="text-sm text-gray-400">{t('projects.client')}</div>
                <div className="font-medium">{project.client}</div>
              </div>
            </div>
            <div className="flex items-center text-gray-300">
              <Square className="w-5 h-5 text-amber-400 mr-3" />
              <div>
                <div className="text-sm text-gray-400">{t('projects.surface')}</div>
                <div className="font-medium">{project.surface}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Images */}
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.images.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg cursor-pointer group"
                onClick={() => openLightbox(index)}
              >
                <img
                  src={image}
                  alt={`${project.title} - Image ${index + 1}`}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 border-2 border-white rounded-full flex items-center justify-center">
                      <span className="text-xl">+</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Project Description */}
        <div className="mb-20">
          <div className="bg-slate-800 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Description</h2>
            <p className="text-gray-300 text-lg leading-relaxed">
              {project.description[language]}
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        images={project.images}
        currentIndex={currentImageIndex}
        isOpen={lightboxOpen}
        onClose={closeLightbox}
        onNext={nextImage}
        onPrev={prevImage}
      />
    </div>
  );
};

export default ProjectDetail;