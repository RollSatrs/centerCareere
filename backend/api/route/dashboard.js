import express from 'express';
import { authenticateToken } from '../service/authMiddleware.js';

export const dashboardRouter = express.Router();

// Главная панель - ЗАЩИЩЁННЫЙ маршрут
dashboardRouter.get('/', authenticateToken, async (req, res) => {
    try {
        const { id, role, email } = req.user;
        
        res.json({
            message: `Добро пожаловать в личный кабинет!`,
            user: {
                id,
                role,
                email
            },
            dashboard: {
                notifications: [],
                stats: {
                    totalItems: 0,
                    activeItems: 0
                }
            }
        });
    } catch (error) {
        console.error('Ошибка загрузки панели:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// Уведомления - ЗАЩИЩЁННЫЙ маршрут
dashboardRouter.get('/notifications', authenticateToken, async (req, res) => {
    try {
        const { id, role } = req.user;
        
        // В будущем здесь будет логика получения уведомлений из БД
        const notifications = [
            {
                id: 1,
                message: 'Добро пожаловать в систему!',
                type: 'info',
                createdAt: new Date()
            }
        ];
        
        res.json({
            notifications,
            count: notifications.length
        });
    } catch (error) {
        console.error('Ошибка получения уведомлений:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

// Статистика - ЗАЩИЩЁННЫЙ маршрут
dashboardRouter.get('/stats', authenticateToken, async (req, res) => {
    try {
        const { id, role } = req.user;
        
        let stats = {};
        
        if (role === 'student') {
            stats = {
                applications: 0,
                interviews: 0,
                offers: 0
            };
        } else if (role === 'organization') {
            stats = {
                vacancies: 0,
                applications: 0,
                employees: 0
            };
        }
        
        res.json({ stats });
    } catch (error) {
        console.error('Ошибка получения статистики:', error);
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
