import express from 'express';
import { searchStudentsForOrganization } from '../service/studentSearchService.js';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Middleware для проверки аутентификации организации
const authenticateOrganization = (req, res, next) => {
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
        return res.status(401).json({ error: 'Токен не предоставлен' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret_key');
        if (decoded.userType !== 'organization') {
            return res.status(403).json({ error: 'Доступ только для организаций' });
        }
        req.organizationId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({ error: 'Недействительный токен' });
    }
};

// POST /api/organization/search-students - Поиск студентов с помощью ИИ
router.post('/search-students', authenticateOrganization, async (req, res) => {
    try {
        const { query, filters = {} } = req.body;

        if (!query || query.trim().length === 0) {
            return res.status(400).json({
                error: 'Необходимо указать поисковый запрос'
            });
        }

        console.log(`Поиск студентов для организации ${req.organizationId}:`, { query, filters });

        const students = await searchStudentsForOrganization(query, filters);

        res.json({
            success: true,
            query,
            filters,
            studentsFound: students.length,
            students: students.map(student => ({
                id: student.id,
                firstName: student.firstName,
                lastName: student.lastName,
                email: student.email,
                phone: student.phone,
                gender: student.gender,
                birthDate: student.birthDate,
                city: student.city,
                aiScore: student.aiScore,
                matchReasons: student.matchReasons,
                mockData: student.mockData
            }))
        });

    } catch (error) {
        console.error('Ошибка поиска студентов:', error);
        res.status(500).json({
            error: 'Внутренняя ошибка сервера при поиске студентов',
            details: error.message
        });
    }
});

// GET /api/organization/student/:id - Получить детальную информацию о студенте
router.get('/student/:id', authenticateOrganization, async (req, res) => {
    try {
        const { id } = req.params;

        // Имитируем получение детальной информации о студенте
        const students = await searchStudentsForOrganization('', {});
        const student = students.find(s => s.id == id);

        if (!student) {
            return res.status(404).json({ error: 'Студент не найден' });
        }

        res.json({
            success: true,
            student: {
                ...student,
                detailedInfo: {
                    portfolio: 'https://github.com/student-portfolio',
                    linkedIn: 'https://linkedin.com/in/student',
                    resume: 'Доступно по запросу',
                    availableFrom: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // Через месяц
                    expectedSalary: '80000-120000 руб',
                    workFormat: 'Гибрид, удаленка',
                    languages: ['Русский (родной)', 'Английский (B2)', 'Немецкий (A2)']
                }
            }
        });

    } catch (error) {
        console.error('Ошибка получения информации о студенте:', error);
        res.status(500).json({
            error: 'Внутренняя ошибка сервера',
            details: error.message
        });
    }
});

// POST /api/organization/save-student - Сохранить студента в избранное
router.post('/save-student', authenticateOrganization, async (req, res) => {
    try {
        const { studentId, notes = '' } = req.body;
        const organizationId = req.organizationId;

        if (!studentId) {
            return res.status(400).json({ error: 'ID студента обязателен' });
        }

        // Здесь бы сохранение в БД, пока имитируем
        console.log(`Организация ${organizationId} сохранила студента ${studentId} с заметками: ${notes}`);

        res.json({
            success: true,
            message: 'Студент добавлен в избранное',
            savedAt: new Date()
        });

    } catch (error) {
        console.error('Ошибка сохранения студента:', error);
        res.status(500).json({
            error: 'Ошибка сохранения студента',
            details: error.message
        });
    }
});

// GET /api/organization/saved-students - Получить сохраненных студентов
router.get('/saved-students', authenticateOrganization, async (req, res) => {
    try {
        const organizationId = req.organizationId;

        // Имитируем получение сохраненных студентов
        console.log(`Получение сохраненных студентов для организации ${organizationId}`);

        res.json({
            success: true,
            savedStudents: [], // Пока пустой массив
            message: 'Пока нет сохраненных студентов'
        });

    } catch (error) {
        console.error('Ошибка получения сохраненных студентов:', error);
        res.status(500).json({
            error: 'Ошибка получения сохраненных студентов',
            details: error.message
        });
    }
});

export default router;
