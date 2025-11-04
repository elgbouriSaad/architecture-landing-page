import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Filter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { projects } from '../data/projects';

const Projects: React.FC = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [isAnimating, setIsAnimating] = useState(false);

  const filters = [
    { key: 'all', label: t('projects.filter.all') },
    { key: 'residential', label: t('projects.filter.residential') },
    { key: 'commercial', label: t('projects.filter.commercial') },
    { key: 'competition', label: t('projects.filter.competition') },
  ];

  // Handle filter from navigation state
  useEffect(() => {
    if (location.state?.filter) {
      setActiveFilter(location.state.filter);
      // Clear the state to prevent issues with browser back/forward
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  useEffect(() => {
    setIsAnimating(true);
    setTimeout(() => {
      const filtered = activeFilter === 'all' 
        ? projects 
        : projects.filter(project => project.type === activeFilter);
      setFilteredProjects(filtered);
      setIsAnimating(false);
    }, 300);
  }, [activeFilter]);

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'residential':
        return t('projects.type.residential');
      case 'commercial':
        return t('projects.type.commercial');
      case 'competition':
        return t('projects.type.competition');
      default:
        return type;
    }
  };

  const getFilterCount = (filterKey: string) => {
    if (filterKey === 'all') return projects.length;
    return projects.filter(project => project.type === filterKey).length;
  };

  return (
    <div className="bg-slate-900 min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-5xl font-bold text-white mb-6">{t('projects.title')}</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            {t('projects.subtitle')}
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center text-gray-400 mr-4">
            <Filter className="w-4 h-4 mr-2" />
            <span className="text-sm font-medium">{t('projects.filter.by')}</span>
          </div>
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`group relative px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                activeFilter === filter.key
                  ? 'bg-amber-500 text-slate-900 shadow-lg shadow-amber-500/25'
                  : 'bg-slate-800 text-gray-300 hover:bg-slate-700 hover:text-white border border-slate-700 hover:border-slate-600'
              }`}
            >
              <span className="relative z-10">{filter.label}</span>
              <span className={`absolute top-1 right-1 w-5 h-5 text-xs rounded-full flex items-center justify-center transition-all duration-300 ${
                activeFilter === filter.key
                  ? 'bg-slate-900 text-amber-400'
                  : 'bg-amber-500 text-slate-900 opacity-0 group-hover:opacity-100'
              }`}>
                {getFilterCount(filter.key)}
              </span>
            </button>
          ))}
        </div>

        {/* Active Filter Indicator */}
        {activeFilter !== 'all' && (
          <div className="flex justify-center mb-8 animate-fade-in-up">
            <div className="bg-slate-800 rounded-full px-6 py-2 border border-amber-400/30">
              <span className="text-gray-300 text-sm">
                {t('projects.filter.by')} <span className="text-amber-400 font-medium">{filters.find(f => f.key === activeFilter)?.label}</span>
                <span className="text-gray-500 ml-2">({filteredProjects.length} {filteredProjects.length === 1 ? 'projet' : 'projets'})</span>
              </span>
              <button
                onClick={() => setActiveFilter('all')}
                className="ml-3 text-gray-400 hover:text-amber-400 transition-colors duration-200"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Projects Grid */}
        <div className={`transition-all duration-300 ${isAnimating ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {filteredProjects.map((project, index) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group bg-slate-800 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-4 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                  <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/10 transition-colors duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full backdrop-blur-sm transition-all duration-300 ${
                      project.type === 'residential' ? 'bg-blue-500/80 text-white' :
                      project.type === 'commercial' ? 'bg-green-500/80 text-white' :
                      'bg-purple-500/80 text-white'
                    } group-hover:scale-110`}>
                      {getTypeLabel(project.type)}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-amber-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-sm mb-1 opacity-80 group-hover:opacity-100 transition-opacity duration-300">{project.location}</p>
                    <div className="flex justify-between items-center text-xs text-gray-400 opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                      <span>{project.year}</span>
                      <span>{project.surface}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {filteredProjects.length === 0 && !isAnimating && (
          <div className="text-center py-20 animate-fade-in-up">
            <div className="text-6xl mb-4">🏗️</div>
            <p className="text-gray-400 text-lg mb-4">{t('projects.no.results')}</p>
            <button
              onClick={() => setActiveFilter('all')}
              className="px-6 py-3 bg-amber-500 text-slate-900 font-semibold rounded-lg hover:bg-amber-400 transition-all duration-300 hover:scale-105"
            >
              {t('projects.filter.all')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Projects;