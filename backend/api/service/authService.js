import { Student, Organization, Employee } from "../../database/dbTables.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

function generateToken(user, role){
    return jwt.sign(
        {
            id: user.id,
            email: user.email || user.orgEmail,
            role: role
        },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    )
}

export async function loginStudent({email, password}) {
    const dbStudent = await Student.findOne({ where: { email } });
    if (!dbStudent) throw new Error('Студент не найден');
    const isValid = await checkPassword(password, dbStudent.password);
    if(!isValid) throw new Error('Неверный пароль');
    const token = generateToken(dbStudent, 'student');
    return {student: dbStudent, token};
}

export async function registerStudent({ firstName, lastName, phoneNumber, email, password }) {
    const dbStudent = await Student.findOne({ where: { email } });
    if (dbStudent) throw new Error('Студент уже существует');
    const student = await Student.create({ firstName, lastName, phoneNumber, email, password });
    const token = generateToken(student, 'student');
    return {student, token};
}

export async function registerOrganization({ orgName, bin, orgEmail, orgPhone, password, industry, location, contactPerson, employee }) {
    const dbOrg = await Organization.findOne({ where: { orgEmail } });
    if (dbOrg) throw new Error('Организация уже существует');
    
    const organization = await Organization.create({
        orgName, bin, orgEmail, orgPhone, password, industry, location, contactPerson
    });
    
    // Создаём сотрудника организации
    await Employee.create({
        firstName: employee.firstName,
        lastName: employee.lastName,
        middleName: employee.middleName,
        email: employee.email,
        phoneNumber: employee.phoneNumber,
        password: employee.password,
        position: employee.position,
        organizationId: organization.id
    });
    
    const token = generateToken(organization, 'organization');
    return { organization, token };
}

export async function loginOrganization({ orgEmail, password }) {
    const dbOrg = await Organization.findOne({ where: { orgEmail } });
    if (!dbOrg) throw new Error('Организация не найдена');
    
    const isValid = await checkPassword(password, dbOrg.password);
    if (!isValid) throw new Error('Неверный пароль');
    
    const token = generateToken(dbOrg, 'organization');
    return { organization: dbOrg, token };
}

async function checkPassword(password, hashPassword) {
    return await bcrypt.compare(password, hashPassword);
}