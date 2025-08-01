import express from 'express'
import bcrypt from 'bcrypt'
import { loginStudent, registerStudent } from '../service/authService.js';

export const authRouter = express.Router()


authRouter.post('/stud/login', async(req, res) =>{
    try{
        const {email, password} = req.body
        const result = await loginStudent({email, password})
        res.json(
            {
                message:'Успешный вход',
                token: result.token,
                user: {
                    id: result.student.id,
                    firstName: result.student.firstName,
                    lastName: result.student.lastName,
                    email: result.student.email                
                }
            }
        )
    }catch(err){
        if(err.message === 'Неверный пароль'){
            return res.status(401).json({ message: err.message });
        }
        if(err.message === 'Студент не найден') {
            return res.status(404).json({ message: err.message });
        }        
        res.status(500).json({message: 'Ошибка сервера'})
    }
})

authRouter.post('/stud/register', async(req, res)=>{
    try{
        const { firstName, lastName, phoneNumber, email, password } = req.body;
        const result = await registerStudent({firstName, lastName, phoneNumber, email, password})
        res.status(201).json(
            {
                message: 'Студент зарегистрирован', 
                token: result.token,
                user: {
                    id: result.student.id,
                    firstName: result.student.firstName,
                    lastName: result.student.lastName,
                    email: result.student.email
                }
            }
        )
    }catch(err){
        if(err.message === 'Студент не найден'){
            return res.status(404).json({ message: 'Студент не найден' });
        }
        res.status(500).json({ message: 'Ошибка сервера', error: err.message });
    }
})

authRouter.post('/org/register', async(req, res) =>{
    try{
        const {orgName, bin, orgEmail, orgPhone, password, industry, location, contactPerson} = req.body
    }catch(err){
        res.status(500).json({ message: 'Ошибка сервера', error: err.message });
    }
})
