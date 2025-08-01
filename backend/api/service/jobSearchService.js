import OpenAI from 'openai';
import axios from 'axios';
import * as cheerio from 'cheerio';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Функция для поиска вакансий в интернете
async function searchJobsOnline(query, location = '') {
  try {
    const searchQuery = `${query} вакансии ${location} site:hh.ru OR site:rabota.kz OR site:olx.kz OR site:jobs.kz`;
    
    // Используем Google Custom Search API или делаем поиск по конкретным сайтам
    const jobSites = [
      `https://hh.ru/search/vacancy?text=${encodeURIComponent(query)}&area=160`, // Казахстан
      `https://rabota.kz/search/${encodeURIComponent(query)}`,
      `https://jobs.kz/search?q=${encodeURIComponent(query)}`
    ];

    const jobs = [];
    
    for (const siteUrl of jobSites) {
      try {
        const response = await axios.get(siteUrl, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
          },
          timeout: 10000
        });

        // Парсим HTML с помощью cheerio
        const $ = cheerio.load(response.data);
        
        // Извлекаем вакансии (это примерная структура, нужно адаптировать под каждый сайт)
        $('.vacancy-card, .job-item, .vacancy-item').each((index, element) => {
          if (jobs.length < 20) { // Ограничиваем количество результатов
            const title = $(element).find('.vacancy-title, .job-title, h3, h2').first().text().trim();
            const company = $(element).find('.company-name, .employer, .company').first().text().trim();
            const location = $(element).find('.location, .city, .region').first().text().trim();
            const salary = $(element).find('.salary, .wage, .price').first().text().trim();
            const link = $(element).find('a').first().attr('href');
            
            if (title && title.length > 0) {
              jobs.push({
                id: Date.now() + Math.random(),
                title: title,
                company: company || 'Не указано',
                location: location || 'Не указано',
                salary: salary || 'По договоренности',
                description: title,
                source: siteUrl.includes('hh.ru') ? 'HeadHunter' : 
                       siteUrl.includes('rabota.kz') ? 'Rabota.kz' : 'Jobs.kz',
                link: link ? (link.startsWith('http') ? link : `${new URL(siteUrl).origin}${link}`) : '#',
                datePosted: new Date().toISOString(),
                type: 'Полная занятость'
              });
            }
          }
        });
      } catch (error) {
        console.error(`Ошибка парсинга ${siteUrl}:`, error.message);
      }
    }

    return jobs;
  } catch (error) {
    console.error('Ошибка поиска в интернете:', error);
    return [];
  }
}

// Функция для улучшения результатов поиска с помощью OpenAI
async function enhanceJobSearchResults(jobs, originalQuery) {
  try {
    if (!jobs || jobs.length === 0) {
      return [];
    }

    const prompt = `
Анализируй следующие вакансии и улучши их описания для поискового запроса: "${originalQuery}"

Вакансии:
${jobs.map((job, index) => `
${index + 1}. ${job.title}
Компания: ${job.company}
Локация: ${job.location}
Зарплата: ${job.salary}
`).join('\n')}

Задачи:
1. Оцени релевантность каждой вакансии для запроса (1-10)
2. Создай краткое описание (2-3 предложения) для каждой вакансии
3. Определи ключевые навыки для каждой позиции
4. Отсортируй вакансии по релевантности

Ответ в JSON формате:
{
  "jobs": [
    {
      "index": 0,
      "relevanceScore": 8,
      "enhancedDescription": "описание",
      "keySkills": ["навык1", "навык2"],
      "recommendations": "рекомендации для кандидата"
    }
  ]
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 2000
    });

    const aiResponse = JSON.parse(completion.choices[0].message.content);
    
    // Объединяем исходные данные с улучшениями от AI
    const enhancedJobs = aiResponse.jobs.map(aiJob => {
      const originalJob = jobs[aiJob.index];
      return {
        ...originalJob,
        relevanceScore: aiJob.relevanceScore,
        enhancedDescription: aiJob.enhancedDescription,
        keySkills: aiJob.keySkills,
        recommendations: aiJob.recommendations
      };
    });

    // Сортируем по релевантности
    return enhancedJobs.sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0));

  } catch (error) {
    console.error('Ошибка улучшения результатов с OpenAI:', error);
    // Возвращаем исходные результаты если AI не сработал
    return jobs;
  }
}

// Функция для генерации персонализированных рекомендаций
async function generateJobRecommendations(query, userProfile = {}) {
  try {
    const prompt = `
Пользователь ищет работу по запросу: "${query}"

Профиль пользователя:
- Образование: ${userProfile.education || 'Не указано'}
- Опыт: ${userProfile.experience || 'Не указан'}
- Навыки: ${userProfile.skills?.join(', ') || 'Не указаны'}
- Локация: ${userProfile.location || 'Не указана'}

Создай персонализированные рекомендации:
1. Подходящие позиции
2. Рекомендации по улучшению профиля
3. Дополнительные навыки для изучения
4. Средняя зарплата в регионе

Ответ в JSON:
{
  "recommendedPositions": ["позиция1", "позиция2"],
  "profileImprovements": ["совет1", "совет2"],
  "skillsToLearn": ["навык1", "навык2"],
  "salaryRange": "диапазон зарплат",
  "marketInsights": "аналитика рынка"
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1000
    });

    return JSON.parse(completion.choices[0].message.content);
  } catch (error) {
    console.error('Ошибка генерации рекомендаций:', error);
    return {
      recommendedPositions: [],
      profileImprovements: [],
      skillsToLearn: [],
      salaryRange: "Данные недоступны",
      marketInsights: "Анализ недоступен"
    };
  }
}

// Основная функция поиска
export async function searchJobs({ query, location, jobType, userProfile }) {
  try {
    console.log(`Начинаю поиск вакансий: ${query} в ${location}`);
    
    // 1. Ищем вакансии в интернете
    const onlineJobs = await searchJobsOnline(query, location);
    console.log(`Найдено ${onlineJobs.length} вакансий в интернете`);
    
    // 2. Улучшаем результаты с помощью OpenAI
    const enhancedJobs = await enhanceJobSearchResults(onlineJobs, query);
    console.log(`Обработано ${enhancedJobs.length} вакансий с помощью AI`);
    
    // 3. Генерируем персонализированные рекомендации
    const recommendations = await generateJobRecommendations(query, userProfile);
    
    // 4. Если не нашли вакансии в интернете, создаем примеры с помощью AI
    let finalJobs = enhancedJobs;
    if (finalJobs.length === 0) {
      finalJobs = await generateSampleJobs(query, location);
    }

    return {
      jobs: finalJobs.slice(0, 15), // Ограничиваем до 15 результатов
      recommendations,
      totalFound: finalJobs.length,
      searchQuery: query,
      location: location
    };

  } catch (error) {
    console.error('Ошибка в основной функции поиска:', error);
    throw error;
  }
}

// Функция для генерации примеров вакансий если ничего не найдено
async function generateSampleJobs(query, location) {
  try {
    const prompt = `
Создай реалистичные примеры вакансий для запроса: "${query}" в локации: "${location}"

Создай 10 вакансий в JSON формате:
{
  "jobs": [
    {
      "id": "unique_id",
      "title": "название позиции",
      "company": "название компании",
      "location": "город",
      "salary": "зарплата в тенге",
      "description": "описание вакансии",
      "keySkills": ["навык1", "навык2"],
      "type": "тип занятости",
      "source": "AI Generated",
      "relevanceScore": 9
    }
  ]
}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
      max_tokens: 2000
    });

    const response = JSON.parse(completion.choices[0].message.content);
    return response.jobs.map(job => ({
      ...job,
      datePosted: new Date().toISOString(),
      link: '#',
      enhancedDescription: job.description
    }));

  } catch (error) {
    console.error('Ошибка генерации примеров вакансий:', error);
    return [];
  }
}
