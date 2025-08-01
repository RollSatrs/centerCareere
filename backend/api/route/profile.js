import express from 'express';
import { authenticateToken } from '../service/authMiddleware.js';
import {getProfile, addGender} from '../service/profileService.js'
import { Student, Organization } from '../../database/dbTables.js';

export const profileRouter = express.Router();

// Получение профиля - ЗАЩИЩЁННЫЙ маршрут
profileRouter.get('/student', authenticateToken, async (req, res) => {
    try {
        const profile = await getProfile(req.user); // req.user содержит данные из токена
        if (!profile) {
            return res.status(404).json({ message: 'Профиль не найден' });
        }
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: 'Ошибка сервера' });
    }
});

profileRouter.put('/gender', authenticateToken, async(req, res) =>{
    try{
        const {gender} = req.body
        if(!gender){
            return res.status(400).json({ message: 'Пол не указан' });
        }
        const updateStudentGender = await addGender(req.user, gender)
        res.json(
            {
                message: 'Пол успешно обнавлен',
                student: updateStudentGender
            }
        )
    }catch(err){
        console.error('Ошибка при сохранении пола:', err);
        res.status(400).json({ message: err.message });
    }
})

// Обновление профиля - ЗАЩИЩЁННЫЙ маршрут
profileRouter.put('/update', authenticateToken, async (req, res) => {
});

// Удаление аккаунта - ЗАЩИЩЁННЫЙ маршрут
profileRouter.delete('/delete', authenticateToken, async (req, res) => {

});
