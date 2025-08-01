import OpenAI from 'openai';
import axios from 'axios';
import * as cheerio from 'cheerio';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

class DeepSearchAgent {
  constructor() {
    this.maxRetries = 3;
    this.timeout = 30000; // 30 секунд
  }

  async searchJobs(userQuery, location = '', jobType = '') {
    console.log(`🔍 DeepSearch запущен: "${userQuery}" в ${location || 'любой локации'}`);
    
    try {
      // 1. Анализируем запрос с помощью OpenAI
      const enhancedQuery = await this.enhanceSearchQuery(userQuery, location, jobType);
      
      console.log('enhancedQuery', enhancedQuery);


      // 2. Выполняем параллельный поиск по разным источникам
      const searchPromises = [
        this.searchGoogle(enhancedQuery),
        this.searchHH(userQuery, location),
        this.searchLinkedIn(userQuery, location),
      ];

      const searchResults = await Promise.all(searchPromises);

      console.log('searchResults: ',searchResults)
      
      // 3. Собираем все результаты
      let allJobs = [];
      searchResults.forEach((result, index) => {
        if (result.status === 'fulfilled' && result.value) {
          allJobs.push(...result.value);
          console.log(`✅ Источник ${index + 1}: найдено ${result.value.length} вакансий`);
        } else {
          console.log(`❌ Источник ${index + 1}: ошибка поиска`);
        }
      });

      // 4. Обрабатываем результаты с помощью AI
      const processedJobs = await this.processJobsWithAI(allJobs, userQuery, location);
      
      console.log(`🎯 Итого найдено: ${processedJobs.length} релевантных вакансий`);
      return processedJobs;

    } catch (error) {
      console.error('❌ Ошибка DeepSearch:', error);
      
      // Fallback: генерируем примеры с помощью AI
      return await this.generateFallbackJobs(userQuery, location);
    }
  }

  async enhanceSearchQuery(query, location, jobType) {
    try {
      const prompt = `
        Улучши поисковый запрос для поиска вакансий:

        Исходный запрос: "${query}"
        Локация: "${location}"
        Тип работы: "${jobType}"

        Создай оптимизированные поисковые запросы для:
        1. Google поиска
        2. HeadHunter
        3. LinkedIn

        Верни JSON:
        {
          "google_queries": ["запрос1", "запрос2", "запрос3"],
          "hh_query": "оптимизированный запрос для HH",
          "linkedin_query": "оптимизированный запрос для LinkedIn",
          "keywords": ["ключевое слово1", "ключевое слово2"]
        }
        `;

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.3,
      });

      return JSON.parse(completion.choices[0].message.content);
    } catch (error) {
      console.error('Ошибка улучшения запроса:', error);
      return {
        google_queries: [`${query} вакансии ${location}`, `${query} работа ${location}`, `${query} jobs ${location}`],
        hh_query: query,
        linkedin_query: query,
        keywords: query.split(' ')
      };
    }
  }

  async searchGoogle(enhancedQuery) {
    try {
      const jobs = [];
      
      for (const query of enhancedQuery.google_queries || []) {
        const searchQuery = `${query} site:hh.kz OR site:hh.ru OR site:linkedin.com OR site:indeed.com`;
        
        if (process.env.SERPER_API_KEY) {
          const results = await this.searchWithSerper(searchQuery);
          jobs.push(...results);
        }
      }

      return this.formatGoogleResults(jobs);
    } catch (error) {
      console.error('Ошибка Google поиска:', error);
      return [];
    }
  }

  async searchWithSerper(query) {
    try {
      const response = await axios.post('https://google.serper.dev/search', {
        q: query,
        num: 10,
        gl: 'kz',
        hl: 'ru'
      }, {
        headers: {
          'X-API-KEY': process.env.SERPER_API_KEY,
          'Content-Type': 'application/json',
        },
        timeout: this.timeout
      });

      return response.data.organic || [];
    } catch (error) {
      console.error('Ошибка Serper API:', error);
      return [];
    }
  }

  async searchHH(query, location) {
    try {
      const jobs = [];
      const searchUrls = [
        `https://hh.kz/search/vacancy?text=${encodeURIComponent(query)}&area=160`, // Алматы
        `https://hh.ru/search/vacancy?text=${encodeURIComponent(query)}&area=1`, // Москва
      ];

      for (const url of searchUrls) {
        try {
          const response = await axios.get(url, {
            headers: {
              'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            },
            timeout: this.timeout
          });

          const $ = cheerio.load(response.data);
          
          $('.vacancy-serp-item').each((index, element) => {
            if (jobs.length >= 20) return false; // Ограничиваем количество

            const $job = $(element);
            const job = this.parseHHVacancy($job, url.includes('hh.kz') ? 'hh.kz' : 'hh.ru');
            
            if (job.title && job.company) {
              jobs.push(job);
            }
          });
        } catch (error) {
          console.error(`Ошибка парсинга ${url}:`, error.message);
        }
      }

      return jobs;
    } catch (error) {
      console.error('Ошибка поиска HH:', error);
      return [];
    }
  }

  parseHHVacancy($job, source) {
    return {
      title: $job.find('[data-qa="vacancy-serp__vacancy-title"]').text().trim(),
      company: $job.find('[data-qa="vacancy-serp__vacancy-employer"]').text().trim(),
      location: $job.find('[data-qa="vacancy-serp__vacancy-address"]').text().trim(),
      salary: $job.find('[data-qa="vacancy-serp__vacancy-compensation"]').text().trim() || 'Не указана',
      description: $job.find('.g-user_content').text().trim(),
      url: this.normalizeUrl($job.find('[data-qa="vacancy-serp__vacancy-title"]').attr('href'), source),
      source: source === 'hh.kz' ? 'HeadHunter KZ' : 'HeadHunter RU',
      posted_date: this.extractDate($job.find('.vacancy-serp-item__publication-date').text()),
      job_type: 'full-time'
    };
  }

  async searchLinkedIn(query, location) {
    try {
      // LinkedIn требует специальной обработки из-за защиты от ботов
      // Используем Google для поиска LinkedIn вакансий
      const linkedInQuery = `${query} ${location} site:linkedin.com/jobs`;
      
      if (process.env.SERPER_API_KEY) {
        const results = await this.searchWithSerper(linkedInQuery);
        return this.formatLinkedInResults(results);
      }
      
      return [];
    } catch (error) {
      console.error('Ошибка поиска LinkedIn:', error);
      return [];
    }
  }

  formatGoogleResults(results) {
    return results.map(result => ({
      title: this.extractJobTitle(result.title),
      company: this.extractCompany(result.snippet),
      location: this.extractLocation(result.snippet),
      salary: this.extractSalary(result.snippet),
      description: result.snippet,
      url: result.link,
      source: this.getSourceFromUrl(result.link),
      job_type: 'not-specified',
      relevance_score: 0.5
    })).filter(job => job.title && job.title.length > 0);
  }

  formatLinkedInResults(results) {
    return results.map(result => ({
      title: result.title.replace(' - LinkedIn', ''),
      company: this.extractCompany(result.snippet),
      location: this.extractLocation(result.snippet),
      salary: this.extractSalary(result.snippet),
      description: result.snippet,
      url: result.link,
      source: 'LinkedIn',
      job_type: 'not-specified',
      relevance_score: 0.6
    })).filter(job => job.title && job.title.length > 0);
  }

  async processJobsWithAI(jobs, originalQuery, location) {
    if (!jobs || jobs.length === 0) {
      return [];
    }

    try {
      const prompt = `
Проанализируй найденные вакансии и отфильтруй самые релевантные:

Исходный запрос: "${originalQuery}"
Локация: "${location}"

Найденные вакансии:
${JSON.stringify(jobs.slice(0, 30), null, 2)}

Задачи:
1. Оцени релевантность каждой вакансии (relevance_score от 0 до 1)
2. Извлеки требования и преимущества
3. Определи уровень опыта (junior/middle/senior)
4. Стандартизируй зарплату
5. Удали дубликаты и нерелевантные результаты

Верни JSON массив (максимум 15 вакансий):
[
  {
    "title": "название позиции",
    "company": "название компании", 
    "location": "город, страна",
    "salary": "стандартизированная зарплата",
    "description": "краткое описание (до 200 символов)",
    "requirements": ["требование1", "требование2"],
    "benefits": ["преимущество1", "преимущество2"],
    "url": "ссылка",
    "source": "источник",
    "relevance_score": 0.95,
    "job_type": "full-time/part-time/contract/remote",
    "experience_level": "junior/middle/senior/not-specified",
    "posted_date": "дата (если есть)"
  }
]

Сортируй по relevance_score (убывание). Исключи вакансии с relevance_score < 0.4.
`;

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo-16k",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.2,
        max_tokens: 4000
      });

      const content = completion.choices[0].message.content;
      const cleanContent = content.replace(/```json\n?|\n?```/g, '');
      const processedJobs = JSON.parse(cleanContent);
      
      return Array.isArray(processedJobs) ? processedJobs : [];

    } catch (error) {
      console.error('Ошибка обработки с AI:', error);
      
      // Fallback: базовая обработка без AI
      return this.basicProcessing(jobs, originalQuery);
    }
  }

  basicProcessing(jobs, query) {
    const queryWords = query.toLowerCase().split(' ');
    
    return jobs
      .map(job => ({
        ...job,
        relevance_score: this.calculateRelevance(job, queryWords),
        requirements: this.extractRequirements(job.description),
        benefits: this.extractBenefits(job.description),
        experience_level: this.detectExperienceLevel(job.title + ' ' + job.description)
      }))
      .filter(job => job.relevance_score > 0.3)
      .sort((a, b) => b.relevance_score - a.relevance_score)
      .slice(0, 15);
  }

  calculateRelevance(job, queryWords) {
    const text = `${job.title} ${job.description} ${job.company}`.toLowerCase();
    const matches = queryWords.filter(word => text.includes(word)).length;
    return Math.min(matches / queryWords.length * 0.8 + 0.2, 1);
  }

  extractRequirements(text) {
    const requirements = [];
    const techWords = ['javascript', 'python', 'react', 'node.js', 'html', 'css', 'sql', 'git'];
    
    techWords.forEach(tech => {
      if (text.toLowerCase().includes(tech)) {
        requirements.push(tech);
      }
    });
    
    return requirements.slice(0, 5);
  }

  extractBenefits(text) {
    const benefits = [];
    const benefitWords = ['удаленно', 'гибкий', 'страховка', 'обучение', 'карьера'];
    
    benefitWords.forEach(benefit => {
      if (text.toLowerCase().includes(benefit)) {
        benefits.push(benefit);
      }
    });
    
    return benefits.slice(0, 3);
  }

  detectExperienceLevel(text) {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('junior') || lowerText.includes('стажер')) return 'junior';
    if (lowerText.includes('senior') || lowerText.includes('ведущий')) return 'senior';
    if (lowerText.includes('middle') || lowerText.includes('опыт')) return 'middle';
    return 'not-specified';
  }

  async generateFallbackJobs(query, location) {
    try {
      const prompt = `
Создай реалистичные примеры вакансий для поиска: "${query}" в локации: "${location}"

Создай 10 разнообразных вакансий в JSON формате:
[
  {
    "title": "название позиции",
    "company": "реальное название компании",
    "location": "${location || 'Алматы, Казахстан'}",
    "salary": "зарплата в тенге/рублях",
    "description": "реалистичное описание вакансии",
    "requirements": ["требование1", "требование2", "требование3"],
    "benefits": ["льгота1", "льгота2"],
    "url": "#",
    "source": "AI Generated",
    "relevance_score": 0.8,
    "job_type": "full-time",
    "experience_level": "middle",
    "posted_date": "2024-01-15"
  }
]

Вакансии должны быть реалистичными и соответствовать рынку труда Казахстана/России.
`;

      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.8,
        max_tokens: 2000
      });

      const content = completion.choices[0].message.content;
      const cleanContent = content.replace(/```json\n?|\n?```/g, '');
      const fallbackJobs = JSON.parse(cleanContent);
      
      return Array.isArray(fallbackJobs) ? fallbackJobs : [];

    } catch (error) {
      console.error('Ошибка генерации fallback вакансий:', error);
      return this.getStaticFallbackJobs(query, location);
    }
  }

  getStaticFallbackJobs(query, location) {
    return [
      {
        title: `${query} специалист`,
        company: "ТОО Инновации",
        location: location || "Алматы, Казахстан",
        salary: "От 300,000 тенге",
        description: `Ищем опытного специалиста в области ${query}. Работа в динамичной команде.`,
        requirements: ["Опыт работы", "Знание English", "Командная работа"],
        benefits: ["ДМС", "Гибкий график"],
        url: "#",
        source: "Static Fallback",
        relevance_score: 0.7,
        job_type: "full-time",
        experience_level: "middle",
        posted_date: new Date().toISOString().split('T')[0]
      }
    ];
  }

  // Вспомогательные методы
  extractJobTitle(title) {
    return title.replace(/\s*-\s*(HeadHunter|LinkedIn|Indeed).*$/, '').trim();
  }

  extractCompany(text) {
    const companyMatch = text.match(/в компании ([^.]+)/i) || text.match(/компания ([^.]+)/i);
    return companyMatch ? companyMatch[1].trim() : 'Не указана';
  }

  extractLocation(text) {
    const cities = ['Алматы', 'Астана', 'Шымкент', 'Караганда', 'Актобе', 'Москва', 'СПб'];
    for (const city of cities) {
      if (text.includes(city)) return city;
    }
    return 'Не указана';
  }

  extractSalary(text) {
    const salaryMatch = text.match(/(\d{1,3}(?:\s?\d{3})*)\s*(тенге|руб|тг|₽)/i);
    return salaryMatch ? `${salaryMatch[1]} ${salaryMatch[2]}` : 'Не указана';
  }

  extractDate(dateText) {
    if (!dateText) return null;
    // Базовое извлечение даты - можно улучшить
    return dateText.trim() || null;
  }

  getSourceFromUrl(url) {
    if (url.includes('hh.kz')) return 'HeadHunter KZ';
    if (url.includes('hh.ru')) return 'HeadHunter RU';
    if (url.includes('linkedin.com')) return 'LinkedIn';
    if (url.includes('indeed.com')) return 'Indeed';
    return 'Интернет';
  }

  normalizeUrl(url, source) {
    if (!url) return '#';
    if (url.startsWith('http')) return url;
    
    const baseUrls = {
      'hh.kz': 'https://hh.kz',
      'hh.ru': 'https://hh.ru'
    };
    
    return `${baseUrls[source] || 'https://hh.kz'}${url}`;
  }
}

export default DeepSearchAgent;
