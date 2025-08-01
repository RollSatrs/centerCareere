import express from 'express';
import { authenticateToken } from '../service/authMiddleware.js';
import { createResume, getResumesByStudentId } from '../service/resumeService.js';

export const resumeRouter = express.Router();

// POST /api/resume/add - добавление резюме
resumeRouter.post('/add', authenticateToken, async (req, res) => {
    try {
        const { 
            citizenship, 
            region, 
            city, 
            birthdate, 
            gender, 
            university, 
            course, 
            speciality, 
            skills, 
            experience, 
            achievements, 
            languages 
        } = req.body;

        // Получаем ID студента из токена
        const studentId = req.user.id;

        const resumeData = {
            citizenship,
            region,
            city,
            birthdate,
            gender,
            university,
            course,
            speciality,
            skills,
            experience,
            achievements,
            languages
        };

        const newResume = await createResume(resumeData, studentId);
        
        res.status(201).json({
            success: true,
            message: 'Резюме успешно создано',
            resume: newResume
        });

    } catch (error) {
        console.error('Ошибка создания резюме:', error);
        res.status(500).json({
            success: false,
            message: 'Ошибка сервера при создании резюме',
            error: error.message
        });
    }
});

// GET /api/resume/student - получение резюме студента
resumeRouter.get('/student', authenticateToken, async (req, res) => {
    try {
        const studentId = req.user.id;
        const resumes = await getResumesByStudentId(studentId);
        
        res.json({
            success: true,
            resumes: resumes
        });

    } catch (error) {
        console.error('Ошибка получения резюме:', error);
        res.status(500).json({
            success: false,
            message: 'Ошибка сервера при получении резюме',
            error: error.message
        });
    }
});

// Получение профиля - ЗАЩИЩЁННЫЙ маршрут
resumeRouter.get('/resume', authenticateToken, async (req, res) => {
    try {
        const profile = await getProfile(req.user); // req.user содержит данные из токена
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});
