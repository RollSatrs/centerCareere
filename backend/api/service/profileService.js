import { Student, Organization, Employee } from "../../database/dbTables.js";
import jwt from 'jsonwebtoken';

export async function getProfile(token) {
    const role = token.role;
    if (role === 'student') {
        const student = await Student.findOne({
            where: { email: token.email },
            attributes: { exclude: ['password'] }
        });
        return student;
    }
    if (role === 'organization') {
        const organization = await Organization.findOne({
            where: { email: token.email },
            attributes: { exclude: ['password'] }
        });
        return organization;
    }

    // Добавь обработку других ролей при необходимости
    return null;
}

export async function addGender(token, gender) {
    try{

        console.log(gender)
        const role = token.role;
        if (role === 'student') {
            const student = await Student.findOne({
                where: { email: token.email },
                attributes: { exclude: ['password'] }
            });
            if (!student) {
                throw new Error('Студент не найден');
            }
            await student.update({gender: gender})
            return await Student.findOne(
                {
                    where: {email: token.email},
                    attributes: {exclude: ['password']}
                }
            );
        }
        if (role === 'organization') {
            const organization = await Organization.findOne({
                where: { email: token.email },
                attributes: { exclude: ['password'] }
            });
            return organization;
        }
    }catch(err){
        throw new Error(`Ошибка при обновлении пола: ${err.message}`);
    }
}