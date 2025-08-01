import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export function JobSearch() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [searchMeta, setSearchMeta] = useState(null);

  const query = searchParams.get('q') || '';
  const location = searchParams.get('location') || '';
  const searchType = searchParams.get('type') || 'deep';

  useEffect(() => {
    if (query) {
      performSearch();
    }
  }, [query, location, searchType]);

  const performSearch = async () => {
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const endpoint = searchType === 'deep' ? '/api/jobs/deep-search' : '/api/jobs/search';
      
      console.log(`🔍 Выполняем ${searchType === 'deep' ? 'DeepSearch' : 'обычный'} поиск...`);
      
      const response = await fetch(`http://localhost:3000${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          query,
          location,
          jobType: 'Ищу работу'
        })
      });

      const data = await response.json();

      if (data.success) {
        setJobs(data.data || []);
        setSearchMeta(data.meta || null);
        console.log(`✅ Найдено ${data.data?.length || 0} вакансий`);
      } else {
        setError(data.message || 'Ошибка поиска');
      }
    } catch (err) {
      setError('Ошибка сети при поиске вакансий');
      console.error('Ошибка поиска:', err);
    } finally {
      setLoading(false);
    }
  };

  const getRelevanceColor = (score) => {
    if (score >= 0.8) return 'text-green-600 bg-green-100';
    if (score >= 0.6) return 'text-yellow-600 bg-yellow-100';
    return 'text-orange-600 bg-orange-100';
  };

  const getExperienceLevel = (level) => {
    const levels = {
      'junior': { label: 'Junior', color: 'bg-blue-100 text-blue-800' },
      'middle': { label: 'Middle', color: 'bg-purple-100 text-purple-800' },
      'senior': { label: 'Senior', color: 'bg-red-100 text-red-800' },
      'not-specified': { label: 'Не указан', color: 'bg-gray-100 text-gray-800' }
    };
    return levels[level] || levels['not-specified'];
  };

  const getSalaryDisplay = (salary) => {
    if (!salary || salary === 'Не указана' || salary === 'По договоренности') {
      return '💰 По договоренности';
    }
    return `💰 ${salary}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center">
        <div className="text-center max-w-md">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full mx-auto mb-6"
          />
          <h2 className="text-2xl font-semibold text-gray-700 mb-3">
            {searchType === 'deep' ? '🤖 AI анализирует вакансии...' : '🔍 Выполняем поиск...'}
          </h2>
          <p className="text-gray-500 mb-4">
            {searchType === 'deep' 
              ? 'DeepSearch AI ищет самые актуальные предложения в интернете'
              : 'Поиск может занять несколько секунд'
            }
          </p>
          <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4">
            <p className="text-sm text-gray-600">
              Запрос: "<span className="font-medium text-orange-600">{query}</span>"
            </p>
            {location && (
              <p className="text-sm text-gray-600">
                Локация: "<span className="font-medium text-orange-600">{location}</span>"
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">
                  Результаты поиска
                </h1>
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  searchType === 'deep' 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {searchType === 'deep' ? '🤖 DeepSearch AI' : '⚡ Быстрый поиск'}
                </div>
              </div>
              <p className="text-gray-600">
                Запрос: "<span className="font-semibold text-orange-600">{query}</span>"
                {location && (
                  <span> в <span className="font-semibold text-orange-600">{location}</span></span>
                )}
              </p>
              {searchMeta && (
                <p className="text-sm text-gray-500 mt-1">
                  Найдено {searchMeta.total_found} вакансий за {(searchMeta.search_time_ms / 1000).toFixed(1)}с
                </p>
              )}
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition flex items-center gap-2"
              >
                <span>🔄</span>
                Новый поиск
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {error ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">😞</div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              Произошла ошибка
            </h2>
            <p className="text-gray-500 mb-6">{error}</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={performSearch}
                className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
              >
                Попробовать снова
              </button>
              <Link
                to="/"
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Изменить запрос
              </Link>
            </div>
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              Вакансии не найдены
            </h2>
            <p className="text-gray-500 mb-6">
              Попробуйте изменить поисковый запрос или локацию
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/"
                className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition"
              >
                Изменить запрос
              </Link>
              <button
                onClick={() => {
                  const newParams = new URLSearchParams(searchParams);
                  newParams.set('type', searchType === 'deep' ? 'quick' : 'deep');
                  navigate(`/job-search?${newParams}`);
                }}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
              >
                Попробовать {searchType === 'deep' ? 'быстрый' : 'умный'} поиск
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Filters and sorting */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">
                Найдено {jobs.length} вакансий
              </h2>
              <div className="flex items-center gap-4">
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-sm">
                  <option>По релевантности</option>
                  <option>По дате</option>
                  <option>По зарплате</option>
                </select>
                <button
                  onClick={() => {
                    const newParams = new URLSearchParams(searchParams);
                    newParams.set('type', searchType === 'deep' ? 'quick' : 'deep');
                    navigate(`/job-search?${newParams}`);
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    searchType === 'deep'
                      ? 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                      : 'bg-orange-100 text-orange-800 hover:bg-orange-200'
                  }`}
                >
                  Переключить на {searchType === 'deep' ? 'быстрый' : 'умный'} поиск
                </button>
              </div>
            </div>

            {/* Job results */}
            <AnimatePresence>
              <div className="space-y-6">
                {jobs.map((job, index) => (
                  <motion.div
                    key={`${job.title}-${job.company}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 border border-gray-200 cursor-pointer"
                    onClick={() => setSelectedJob(job)}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2 hover:text-orange-600 transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-lg text-orange-600 font-medium mb-1">
                          {job.company}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                          <span>📍 {job.location}</span>
                          <span>{getSalaryDisplay(job.salary)}</span>
                          <span>🏢 {job.source}</span>
                          {job.job_type && job.job_type !== 'not-specified' && (
                            <span>⏰ {job.job_type}</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2">
                        {job.relevance_score && (
                          <div className={`px-3 py-1 rounded-full text-xs font-bold ${getRelevanceColor(job.relevance_score)}`}>
                            {Math.round(job.relevance_score * 100)}% совпадение
                          </div>
                        )}
                        
                        {job.experience_level && job.experience_level !== 'not-specified' && (
                          <div className={`px-3 py-1 rounded-full text-xs font-medium ${getExperienceLevel(job.experience_level).color}`}>
                            {getExperienceLevel(job.experience_level).label}
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-gray-700 mb-4 line-clamp-2">
                      {job.description}
                    </p>

                    {(job.requirements?.length > 0 || job.benefits?.length > 0) && (
                      <div className="grid md:grid-cols-2 gap-4 mb-4">
                        {job.requirements?.length > 0 && (
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2 text-sm">Требования:</h4>
                            <div className="flex flex-wrap gap-2">
                              {job.requirements.slice(0, 4).map((req, idx) => (
                                <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                                  {req}
                                </span>
                              ))}
                              {job.requirements.length > 4 && (
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                  +{job.requirements.length - 4}
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                        
                        {job.benefits?.length > 0 && (
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2 text-sm">Преимущества:</h4>
                            <div className="flex flex-wrap gap-2">
                              {job.benefits.slice(0, 3).map((benefit, idx) => (
                                <span key={idx} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                  {benefit}
                                </span>
                              ))}
                              {job.benefits.length > 3 && (
                                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                  +{job.benefits.length - 3}
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="flex justify-between items-center">
                      <div className="text-sm text-gray-500">
                        {job.posted_date && (
                          <span>Опубликовано: {new Date(job.posted_date).toLocaleDateString('ru-RU')}</span>
                        )}
                      </div>
                      
                      <div className="flex gap-3">
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            // TODO: Реализовать сохранение
                            alert('Функция сохранения в разработке');
                          }}
                          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition text-sm"
                        >
                          💾 Сохранить
                        </button>
                        {job.url && job.url !== '#' && (
                          <a
                            href={job.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition text-sm"
                          >
                            📄 Подробнее
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Modal for job details */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedJob(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">{selectedJob.title}</h2>
                    <p className="text-xl text-orange-600 font-medium">{selectedJob.company}</p>
                  </div>
                  <button
                    onClick={() => setSelectedJob(null)}
                    className="text-gray-500 hover:text-gray-700 text-3xl font-light"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Job info */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-3">Информация о вакансии</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <span>📍</span>
                        <span>{selectedJob.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>💰</span>
                        <span>{getSalaryDisplay(selectedJob.salary)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>🏢</span>
                        <span>{selectedJob.source}</span>
                      </div>
                      {selectedJob.job_type && (
                        <div className="flex items-center gap-2">
                          <span>⏰</span>
                          <span>{selectedJob.job_type}</span>
                        </div>
                      )}
                      {selectedJob.posted_date && (
                        <div className="flex items-center gap-2">
                          <span>📅</span>
                          <span>{new Date(selectedJob.posted_date).toLocaleDateString('ru-RU')}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800 mb-3">Оценка соответствия</h3>
                    {selectedJob.relevance_score && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Релевантность</span>
                          <span>{Math.round(selectedJob.relevance_score * 100)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-orange-500 h-2 rounded-full transition-all"
                            style={{ width: `${selectedJob.relevance_score * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                    {selectedJob.experience_level && (
                      <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getExperienceLevel(selectedJob.experience_level).color}`}>
                        {getExperienceLevel(selectedJob.experience_level).label}
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">Описание</h3>
                  <p className="text-gray-700 leading-relaxed">{selectedJob.description}</p>
                </div>

                {/* Requirements and Benefits */}
                <div className="grid md:grid-cols-2 gap-6">
                  {selectedJob.requirements?.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-3">Требования</h3>
                      <div className="space-y-2">
                        {selectedJob.requirements.map((req, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                            <span className="text-gray-700">{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedJob.benefits?.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-3">Преимущества</h3>
                      <div className="space-y-2">
                        {selectedJob.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                            <span className="text-gray-700">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex gap-4 pt-6 border-t">
                  {selectedJob.url && selectedJob.url !== '#' && (
                    <a
                      href={selectedJob.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-orange-500 text-white py-3 px-6 rounded-lg hover:bg-orange-600 transition text-center font-medium"
                    >
                      📄 Открыть на сайте работодателя
                    </a>
                  )}
                  <button
                    onClick={() => {
                      // TODO: Реализовать сохранение
                      alert('Функция сохранения в разработке');
                    }}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
                  >
                    💾 Сохранить в избранное
                  </button>
                  <button
                    onClick={() => setSelectedJob(null)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-medium"
                  >
                    Закрыть
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
