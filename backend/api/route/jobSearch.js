import express from 'express';
import { searchJobs } from '../service/jobSearchService.js';
import { authenticateToken } from '../service/authMiddleware.js';
import DeepSearchAgent from '../service/deepSearchService.js';

const router = express.Router();
const deepSearch = new DeepSearchAgent();

// DeepSearch - умный поиск с AI
router.post('/deep-search', authenticateToken, async (req, res) => {
  try {
    const { query, location, jobType } = req.body;
    
    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Поисковый запрос обязателен'
      });
    }

    console.log(`🤖 DeepSearch запрос: "${query}" в ${location || 'любой локации'}`);
    
    const startTime = Date.now();
    const jobs = await deepSearch.searchJobs(query, location, jobType);
    const searchTime = Date.now() - startTime;

    res.json({
      success: true,
      data: jobs,
      meta: {
        total_found: jobs.length,
        search_time_ms: searchTime,
        query: query,
        location: location || 'Любая',
        search_type: 'DeepSearch AI'
      },
      message: `🎯 Найдено ${jobs.length} релевантных вакансий за ${(searchTime/1000).toFixed(1)}с`
    });

  } catch (error) {
    console.error('❌ Ошибка DeepSearch:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при выполнении глубокого поиска',
      error: process.env.NODE_ENV === 'development' ? error.message : 'Внутренняя ошибка сервера'
    });
  }
});

// Обычный поиск вакансий
router.post('/search', authenticateToken, async (req, res) => {
  try {
    const { query, location, jobType } = req.body;
    
    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Поисковый запрос обязателен'
      });
    }

    const jobs = await searchJobs({
      query,
      location: location || '',
      jobType: jobType || 'Ищу работу'
    });

    res.json({
      success: true,
      data: jobs,
      message: 'Поиск выполнен успешно'
    });

  } catch (error) {
    console.error('Ошибка поиска вакансий:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при поиске вакансий',
      error: error.message
    });
  }
});

// Получить детальную информацию о вакансии
router.get('/job/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Здесь можно добавить логику получения детальной информации
    res.json({
      success: true,
      message: 'Функция в разработке'
    });

  } catch (error) {
    console.error('Ошибка получения вакансии:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при получении вакансии'
    });
  }
});

// Сохранить вакансию в избранное (будущая функция)
router.post('/save/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    
    // TODO: Реализовать сохранение в избранное
    res.json({
      success: true,
      message: 'Вакансия сохранена в избранное',
      job_id: id
    });

  } catch (error) {
    console.error('Ошибка сохранения вакансии:', error);
    res.status(500).json({
      success: false,
      message: 'Ошибка при сохранении вакансии'
    });
  }
});

export default router;
