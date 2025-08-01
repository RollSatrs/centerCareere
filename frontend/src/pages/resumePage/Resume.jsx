import React, { useState } from 'react';
import { Button, message, Steps, theme, Radio, Select, Space, Input } from 'antd';


const data = {
  'Семей': {
    'Университет имени Шакарима': {
      'Инженерно-технологический факультет': [
        'Машиностроение',
        'Химия',
        'Теплоэнергетика',
      ],
      'Факультет ИКТ': [
        'Информационные технологии',
        'Автоматизация и управление',
      ],
    },
    'Медицинский университет Семей': {
      'Школа медицины': ['Общая медицина', 'Педиатрия'],
      'Школа фармации': ['Фармация', 'Сестринское дело'],
    },
    'Университет международного бизнеса': {
      'Факультет бизнеса': ['Менеджмент', 'Маркетинг', 'Финансы'],
      'Факультет права': ['Юриспруденция'],
    },
    'Alikhan Bokeikhan University': {
      'Факультет IT': ['Информатика', 'Цифровые технологии'],
    },
  },
  'Алматы': {
    'КазНУ имени аль-Фараби': {
      'Механико-математический факультет': ['Математика', 'Мехатроника'],
    },
  },
};


const citizenshipOptions = [
  { value: 'Казахстан', label: 'Казахстан' },
  { value: 'Россия', label: 'Россия' },
  { value: 'Узбекистан', label: 'Узбекистан' },
  // Добавь другие страны
];

const regionOptions = [
  { value: 'Абайская область', label: 'Абайская область' },
  { value: 'Алматинская область', label: 'Алматинская область' },
  // Добавь другие регионы
];

const cityOptions = {
  'Абайская область': [
    { value: 'Семей', label: 'Семей' },
    { value: 'Аягоз', label: 'Аягоз' },
    // Добавь другие города
  ],
  'Алматинская область': [
    { value: 'Адматы', label: 'Алматы' },
    { value: 'Талдыкорган', label: 'Талдыкорган' },
    // Добавь другие города
  ],
  // Добавь другие регионы и города
};

const universityOptions ={
  'Семей':[
    {value: 'Университет имени Шакарима', label: 'Университет имени Шакарима'},
    {value: 'Alikhan Bokeikhan University', label: 'Alikhan Bokeikhan University'},
    {value: 'Университет международного бизнеса', label: 'Университет международного бизнеса'},
  ]
}


const genderOptions = [
  { value: 'Мужской', label: 'Мужской' },
  { value: 'Женский', label: 'Женский' },
];

const skillOptions = [
  { value: 'JavaScript', label: 'JavaScript' },
  { value: 'Python', label: 'Python' },
  { value: 'React', label: 'React' },
  // Добавь другие навыки
];

const experienceOptions = [
  { value: 'Стажировка', label: 'Стажировка' },
  { value: 'Работа', label: 'Работа' },
  // Добавь другие варианты
];

const achievementOptions = [
  { value: 'Победа в хакатоне', label: 'Победа в хакатоне' },
  { value: 'Научная публикация', label: 'Научная публикация' },
  // Добавь другие достижения
];

const languageOptions = [
  { value: 'Русский', label: 'Русский' },
  { value: 'Казахский', label: 'Казахский' },
  { value: 'Английский', label: 'Английский' },
  // Добавь другие языки
];

const steps = [
  {
    title: 'Основная информация',
  },
  {
    title: 'Образование',
  },
  {
    title: 'Навыки и опыт',
  },
  {
    title: 'Достижения и языки',
  },
];

export function Resume() {
  const [size, setSize] = useState('middle');
  const { token } = theme.useToken();
  const [current, setCurrent] = useState(0);

  const [selectCountry, setSelectCounty] = useState(null)
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectUniversity, setSelectUniversity] = useState(null)
  const [selectFuclty, setSelectFaculty] = useState(null)
  const [selectSpecalization, setSelectSpecalization] = useState(null)

  const handlerCityChange = (value) =>{
    setSelectCounty(value)
  }

  const [form, setForm] = useState({
    citizenship: '',
    region: '',
    city: '',
    birthdate: '',
    gender: '',
    university: '',
    course: '',
    speciality: '',
    skills: [],
    experience: [],
    achievements: [],
    languages: [],
  });

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
    if (name === 'region') setForm(f => ({ ...f, city: '' }));
  };

  const next = () => setCurrent(current + 1);
  const prev = () => setCurrent(current - 1);

  const items = steps.map(item => ({ key: item.title, title: item.title }));
  const contentStyle = {
    padding: 24,
    backgroundColor: token.colorFillAlter,
    borderRadius: token.borderRadiusLG,
    border: `1px dashed ${token.colorBorder}`,
    marginTop: 16,
  };

  return (
    <div className="flex min-h-screen bg-[#f8f9fa] font-poppins">
      <aside className="w-80 bg-orange-400/60 border-r border-gray-200 p-8 flex flex-col gap-6 ">
        <nav className="flex flex-col gap-3 font-semibold">
          <div className="flex items-center gap-2 text-orange-500 font-bold">
            <span className="material-icons">person</span> 
          </div>
          <a href="#" className="text-orange-500 font-bold">Резюме</a>
          <a href="#" className="text-neutral-900">Архив резюме</a>
          <a href="#" className="text-neutral-900">Профориентация</a>
          <a href="#" className="text-neutral-900">Государственные услуги</a>
          <a href="#" className="text-neutral-900">Профессиональное обучение</a>
          <a href="#" className="text-neutral-900">Дневник-отчет по практике</a>
          <a href="#" className="text-neutral-900">Подписки</a>
          <a href="#" className="text-neutral-900">Избранные вакансии</a>
        </nav>
        <div className="mt-auto flex flex-col gap-2 text-sm text-neutral-700">
          <a href="#">Связаться с карьерным центром</a>
          <a href="#">Помощь</a>
          <a href="#" className="text-red-500">Выход</a>
        </div>
      </aside>     
      <main className="flex-1 px-12 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-bold text-4xl">Добавление резюме</h1>
          <button>Назад к списку резюме</button>
        </div>
        <Steps current={current} items={items} />
        <div style={contentStyle}>
          {current === 0 && (
            <Space direction="vertical"  style={{ width: '100%',  }}>
              Гражданство
              <Select
                size={size}
                placeholder={<span  style={{ color: '#A3A3A3' }}>Гражданство</span>}
                options={citizenshipOptions}
                value={form.citizenship}
                onChange={value => handleChange('citizenship', value)}
                style={{ width: '100%' }}
              />
              Регион проживания
              <Select
                size={size}
                placeholder={<span color='#A3A3A3'>Регион проживания</span>}
                options={regionOptions}
                value={form.region}
                onChange={value => handleChange('region', value)}
                style={{ width: '100%' }}
              />
              Город проживания
              <Select
                size={size}
                placeholder={<span className="text-neutral-400">Город проживания</span>}
                options={form.region ? cityOptions[form.region] : []}
                value={form.city}
                onChange={value => handleChange('city', value)}
                style={{ width: '100%' }}
                disabled={!form.region}
              />
              Дата рождения
              <input
                type="date"
                value={form.birthdate}
                onChange={e => handleChange('birthdate', e.target.value)}
                className="border rounded px-3 py-2 w-full text-neutral-900 placeholder-neutral-400"
                placeholder="Дата рождения"
              />
              Пол
              <Select
                size={size}
                placeholder={<span className="text-neutral-400">Пол</span>}
                options={genderOptions}
                value={form.gender}
                onChange={value => handleChange('gender', value)}
                style={{ width: '100%' }}
              />
            </Space>
          )}
          {current === 1 && (
            <Space direction="vertical" style={{ width: '100%' }}>
              Выбор университетов
              <Select
                size={size}
                options={[
                  {value}
                ]}
              />
              <input
                className="border rounded px-3 py-2 w-full text-neutral-900 placeholder-neutral-400"
                placeholder="Университет"
                value={form.university}
                onChange={e => handleChange('university', e.target.value)}
              />
              <Select
                size={size}
                placeholder={<span className="text-neutral-400">Курс</span>}
                options={[
                  { value: '1', label: '1 курс' },
                  { value: '2', label: '2 курс' },
                  { value: '3', label: '3 курс' },
                  { value: '4', label: '4 курс' },
                  { value: '5', label: '5 курс' },
                ]}
                value={form.course}
                onChange={value => handleChange('course', value)}
                style={{ width: '100%' }}
              />
              <Input
                placeholder='Специальность'
                value={form.speciality}
                onChange={e =>handleChange('speciality', e.target.value)}
              />
              <input
                className="border rounded px-3 py-2 w-full text-neutral-900 placeholder-neutral-400"
                placeholder="Специальность"
                value={form.speciality}
                onChange={e => handleChange('speciality', e.target.value)}
              />
            </Space>
          )}
          {current === 2 && (
            <Radio.Group value={size} onChange={e => setSize(e.target.value)}>
              <Space direction="vertical" style={{ width: '100%' }}>
                <Select
                  mode="tags"
                  size={size}
                  placeholder={<span className="text-neutral-400">Навыки</span>}
                  value={form.skills}
                  onChange={value => handleChange('skills', value)}
                  style={{ width: '100%', minWidth: 400 }}
                  options={skillOptions}
                />
                <Select
                  mode="tags"
                  size={size}
                  placeholder={<span className="text-neutral-400">Опыт работы</span>}
                  value={form.experience}
                  onChange={value => handleChange('experience', value)}
                  style={{ width: '100%', minWidth: 400 }}
                  options={experienceOptions}
                />
              </Space>
            </Radio.Group>
          )}
          {current === 3 && (
            <Radio.Group value={size} onChange={e => setSize(e.target.value)}>
              <Space direction="vertical" style={{ width: '100%' }}>
                <Select
                  mode="tags"
                  size={size}
                  placeholder={<span className="text-neutral-400">Достижения</span>}
                  value={form.achievements}
                  onChange={value => handleChange('achievements', value)}
                  style={{ width: '100%', minWidth: 400 }}
                  options={achievementOptions}
                />
                <Select
                  mode="tags"
                  size={size}
                  placeholder={<span className="text-neutral-400">Языки</span>}
                  value={form.languages}
                  onChange={value => handleChange('languages', value)}
                  style={{ width: '100%', minWidth: 400 }}
                  options={languageOptions}
                />
              </Space>
            </Radio.Group>
          )}
        </div>
        <div style={{ marginTop: 24 }}>
          {current < steps.length - 1 && (
            <Button type="primary" onClick={next}>
              Next
            </Button>
          )}
          {current === steps.length - 1 && (
            <Button type="primary" onClick={() => message.success('Резюме успешно сохранено!')}>
              Done
            </Button>
          )}
          {current > 0 && (
            <Button style={{ margin: '0 8px' }} onClick={prev}>
              Previous
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}