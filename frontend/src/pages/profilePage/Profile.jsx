import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Aside } from '../../components/Sidedbar';
import { PersonalData } from './components/PersonalData';
import { ButtonHendlers } from './components/ButtonHandlers';
import { StudyData } from './components/StudyData';
import { StudentStatistics } from './components/StudentStatistics';
import { SkillsData } from './components/SkillsData';
import { AchievementData } from './components/AchievementData';

export function Profile() {
  const [student, setStudent] = useState(null);
  const [profile, setProfile] = useState(true);


  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('http://localhost:3000/api/profile/student', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setStudent(data))
      .catch(() => setStudent(null));
  }, []);

  if (!student) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#f8f9fa]">
        <div className="text-xl text-gray-500">Загрузка профиля...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#f8f9fa] font-poppins">
      {/* Sidebar */}
      <Aside/>
      {/* Main */}
      <main className="flex-1 px-5 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <span className="text-4xl font-semibold">Мой профиль</span>
          </div>
        </div>
        <div className="bg-white px-12 py-10 rounded-4xl">
          <div className="flex gap-4 mb-6">
            <ButtonHendlers setProfile={setProfile}/>
          </div>
          {
            profile=== true && (
              <div className="bg-gray-100/50 px-10 py-10 rounded-3xl mb-6">
                <h2 className="text-2xl font-semibold mb-6">Мой профиль</h2>

                {/* Основная информация студента */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                  {/* Карточка личной информации */}
                  <PersonalData date={student} />
                  {/* Карточка образования */}
                  <StudyData date={student}/>
                  {/* Карточка статистики */}
                  <StudentStatistics date={student} />
                </div>
                {/* Навыки */}
                <SkillsData data={student}/>
                {/* Достижения */}
                <AchievementData data={student}/>
              </div>
            )
          }

          {
            profile === false && (
              <div className="bg-gray-100/50 px-10 py-10 rounded-3xl">
                <h2 className="text-2xl font-semibold mb-6">Мои резюме</h2>
                {student?.resumes?.length > 0 ? (
                  <div className="grid gap-6">
                    {student.resumes.map((resume, index) => (
                      <div
                        key={index}
                        className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden group"
                      >
                        {/* Заголовок резюме */}
                        <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-3">
                                <span className="text-xl">📄</span>
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-white">
                                  {resume.title || `Резюме ${index + 1}`}
                                </h3>
                                <p className="text-orange-100 text-sm">
                                  Создано: {new Date(resume.created_at || Date.now()).toLocaleDateString('ru-RU')}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="px-3 py-1 bg-white/20 text-white text-xs font-medium rounded-full">
                                Активно
                              </span>
                              <button className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors">
                                <span className="text-white">⋯</span>
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Содержимое резюме */}
                        <div className="p-6">
                          {/* Краткое описание */}
                          <div className="mb-6">
                            <p className="text-gray-700 leading-relaxed">
                              {resume.summary || 'Описание не добавлено'}
                            </p>
                          </div>

                          {/* Информация в карточках */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            {/* Образование */}
                            <div className="bg-blue-50 rounded-xl p-4">
                              <div className="flex items-center mb-2">
                                <span className="text-lg mr-2">🎓</span>
                                <span className="font-medium text-blue-900">Образование</span>
                              </div>
                              <p className="text-sm text-blue-700">{resume.university || 'Не указано'}</p>
                              <p className="text-xs text-blue-600">{resume.speciality || ''}</p>
                            </div>

                            {/* Опыт */}
                            <div className="bg-green-50 rounded-xl p-4">
                              <div className="flex items-center mb-2">
                                <span className="text-lg mr-2">💼</span>
                                <span className="font-medium text-green-900">Опыт</span>
                              </div>
                              <p className="text-sm text-green-700">
                                {resume.experience?.length > 0 ? `${resume.experience.length} записей` : 'Без опыта'}
                              </p>
                            </div>

                            {/* Навыки */}
                            <div className="bg-purple-50 rounded-xl p-4">
                              <div className="flex items-center mb-2">
                                <span className="text-lg mr-2">🛠️</span>
                                <span className="font-medium text-purple-900">Навыки</span>
                              </div>
                              <p className="text-sm text-purple-700">
                                {resume.skills?.length > 0 ? `${resume.skills.length} навыков` : 'Не указано'}
                              </p>
                            </div>
                          </div>

                          {/* Навыки теги */}
                          {resume.skills && resume.skills.length > 0 && (
                            <div className="mb-6">
                              <h4 className="font-medium text-gray-900 mb-3">Ключевые навыки</h4>
                              <div className="flex flex-wrap gap-2">
                                {resume.skills.slice(0, 6).map((skill, skillIndex) => (
                                  <span
                                    key={skillIndex}
                                    className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-full transition-colors"
                                  >
                                    {skill}
                                  </span>
                                ))}
                                {resume.skills.length > 6 && (
                                  <span className="px-3 py-1 bg-orange-100 text-orange-700 text-sm font-medium rounded-full">
                                    +{resume.skills.length - 6} еще
                                  </span>
                                )}
                              </div>
                            </div>
                          )}

                          {/* Статистика и действия */}
                          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span className="flex items-center">
                                <span className="mr-1">👁️</span>
                                {resume.views || 0} просмотров
                              </span>
                              <span className="flex items-center">
                                <span className="mr-1">💌</span>
                                {resume.responses || 0} откликов
                              </span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <button className="px-4 py-2 text-gray-600 hover:text-orange-600 transition-colors">
                                Редактировать
                              </button>
                              <button className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors">
                                Посмотреть
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl shadow-sm p-12 text-center border border-gray-100">
                    <div className="max-w-md mx-auto">
                      <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-4xl">📝</span>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">
                        У вас пока нет резюме
                      </h3>
                      <p className="text-gray-500 mb-6">
                        Создайте свое первое резюме, чтобы работодатели могли найти вас
                      </p>
                      <button
                        onClick={() => navigate('/profile/resume')}
                        className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors"
                      >
                        Создать резюме
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          }
        </div>
      </main>
    </div>
  );
}