import { Student, University, Faculty, Specialty, Education } from './dbTables.js';
import bcrypt from 'bcrypt';

export const fakeStudents = [
    {
        firstName: 'Алексей',
        lastName: 'Петров',
        email: 'alex.petrov@student.ru',
        phoneNumber: '+7 (901) 123-4567',
        password: 'password123',
        birthDate: '2001-05-15',
        gender: 'male',
        skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
        university: 'МГУ имени М.В. Ломоносова',
        faculty: 'Факультет вычислительной математики и кибернетики',
        specialty: 'Прикладная математика и информатика',
        course: 4,
        gpa: 4.5,
        experience: 'Стажировка в Яндексе, разработка веб-приложений',
        projects: ['Интернет-магазин на React', 'API для мобильного приложения'],
        achievements: ['Победитель хакатона 2024', 'Стипендиат президента РФ']
    },
    {
        firstName: 'Мария',
        lastName: 'Иванова',
        email: 'maria.ivanova@student.ru',
        phoneNumber: '+7 (902) 234-5678',
        password: 'password123',
        birthDate: '2000-08-22',
        gender: 'female',
        skills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Science'],
        university: 'МФТИ',
        faculty: 'Факультет инноваций и высоких технологий',
        specialty: 'Прикладные математика и физика',
        course: 5,
        gpa: 4.8,
        experience: 'ML-инженер в Сбербанке, анализ данных',
        projects: ['Система рекомендаций', 'Предсказание цен на недвижимость'],
        achievements: ['Диплом с отличием', 'Публикация в международном журнале']
    },
    {
        firstName: 'Дмитрий',
        lastName: 'Смирнов',
        email: 'dmitry.smirnov@student.ru',
        phoneNumber: '+7 (903) 345-6789',
        password: 'password123',
        birthDate: '2002-03-10',
        gender: 'male',
        skills: ['Java', 'Spring', 'Microservices', 'Docker'],
        university: 'НИУ ВШЭ',
        faculty: 'Факультет компьютерных наук',
        specialty: 'Программная инженерия',
        course: 3,
        gpa: 4.2,
        experience: 'Backend разработчик в Mail.ru',
        projects: ['Микросервисная архитектура', 'REST API для банка'],
        achievements: ['Сертификат Oracle Java', 'Призер олимпиады по программированию']
    },
    {
        firstName: 'Анна',
        lastName: 'Козлова',
        email: 'anna.kozlova@student.ru',
        phoneNumber: '+7 (904) 456-7890',
        password: 'password123',
        birthDate: '2001-12-05',
        gender: 'female',
        skills: ['UI/UX Design', 'Figma', 'Adobe Creative Suite', 'HTML/CSS'],
        university: 'ИТМО',
        faculty: 'Факультет программных технологий и дизайна',
        specialty: 'Дизайн',
        course: 4,
        gpa: 4.6,
        experience: 'UX/UI дизайнер в студии Artemy Lebedev',
        projects: ['Редизайн мобильного банка', 'Дизайн-система для стартапа'],
        achievements: ['Победитель конкурса дизайна', 'Сертификат Google UX Design']
    },
    {
        firstName: 'Иван',
        lastName: 'Волков',
        email: 'ivan.volkov@student.ru',
        phoneNumber: '+7 (905) 567-8901',
        password: 'password123',
        birthDate: '2000-09-18',
        gender: 'male',
        skills: ['C++', 'Algorithms', 'System Programming', 'Linux'],
        university: 'МГТУ имени Н.Э. Баумана',
        faculty: 'Факультет информатики и систем управления',
        specialty: 'Программное обеспечение ЭВМ и информационные технологии',
        course: 5,
        gpa: 4.4,
        experience: 'Системный программист в Kaspersky',
        projects: ['Операционная система учебная', 'Компилятор языка программирования'],
        achievements: ['ACM ICPC финалист', 'Красный диплом']
    },
    {
        firstName: 'София',
        lastName: 'Новикова',
        email: 'sofia.novikova@student.ru',
        phoneNumber: '+7 (906) 678-9012',
        password: 'password123',
        birthDate: '2002-01-25',
        gender: 'female',
        skills: ['React Native', 'Flutter', 'iOS', 'Android'],
        university: 'СПбГУ',
        faculty: 'Математико-механический факультет',
        specialty: 'Прикладная математика и информатика',
        course: 3,
        gpa: 4.3,
        experience: 'Mobile разработчик в Avito',
        projects: ['Мобильное приложение для доставки', 'Игра на Flutter'],
        achievements: ['Стипендия Яндекса', 'Хакатон мобильной разработки - 1 место']
    },
    {
        firstName: 'Максим',
        lastName: 'Федоров',
        email: 'maxim.fedorov@student.ru',
        phoneNumber: '+7 (907) 789-0123',
        password: 'password123',
        birthDate: '2001-07-30',
        gender: 'male',
        skills: ['DevOps', 'Kubernetes', 'AWS', 'Terraform'],
        university: 'МИФИ',
        faculty: 'Факультет автоматики и электроники',
        specialty: 'Информационные системы и технологии',
        course: 4,
        gpa: 4.1,
        experience: 'DevOps инженер в Тинькофф',
        projects: ['CI/CD pipeline', 'Инфраструктура как код'],
        achievements: ['AWS Certified', 'Kubernetes Administrator']
    },
    {
        firstName: 'Елизавета',
        lastName: 'Морозова',
        email: 'elizaveta.morozova@student.ru',
        phoneNumber: '+7 (908) 890-1234',
        password: 'password123',
        birthDate: '2000-11-12',
        gender: 'female',
        skills: ['Data Analytics', 'SQL', 'Power BI', 'Excel'],
        university: 'РЭУ имени Г.В. Плеханова',
        faculty: 'Факультет экономики и бизнеса',
        specialty: 'Экономика',
        course: 5,
        gpa: 4.7,
        experience: 'Аналитик данных в X5 Retail Group',
        projects: ['Анализ продаж ритейла', 'Дашборд для маркетинга'],
        achievements: ['Диплом с отличием', 'Сертификат Microsoft Power BI']
    },
    {
        firstName: 'Артем',
        lastName: 'Соколов',
        email: 'artem.sokolov@student.ru',
        phoneNumber: '+7 (909) 901-2345',
        password: 'password123',
        birthDate: '2002-04-08',
        gender: 'male',
        skills: ['Cybersecurity', 'Penetration Testing', 'Network Security', 'Python'],
        university: 'МТУСИ',
        faculty: 'Факультет информационной безопасности',
        specialty: 'Информационная безопасность',
        course: 3,
        gpa: 4.0,
        experience: 'Стажер в Positive Technologies',
        projects: ['Система обнаружения вторжений', 'Анализ уязвимостей'],
        achievements: ['CTF чемпион России', 'Сертификат CEH']
    },
    {
        firstName: 'Виктория',
        lastName: 'Лебедева',
        email: 'victoria.lebedeva@student.ru',
        phoneNumber: '+7 (910) 012-3456',
        password: 'password123',
        birthDate: '2001-06-20',
        gender: 'female',
        skills: ['Product Management', 'Agile', 'Scrum', 'Analytics'],
        university: 'МГУ имени М.В. Ломоносова',
        faculty: 'Экономический факультет',
        specialty: 'Менеджмент',
        course: 4,
        gpa: 4.5,
        experience: 'Product Manager стажер в VK',
        projects: ['Запуск нового продукта', 'Исследование пользователей'],
        achievements: ['Product Manager сертификат', 'Стипендия Google']
    }
];

export async function seedDatabase() {
    try {
        console.log('🌱 Начинаем заполнение базы данных...');

        for (const studentData of fakeStudents) {
            // Проверяем, существует ли студент
            const existingStudent = await Student.findOne({
                where: { email: studentData.email }
            });

            if (!existingStudent) {
                const student = await Student.create({
                    firstName: studentData.firstName,
                    lastName: studentData.lastName,
                    email: studentData.email,
                    phoneNumber: studentData.phoneNumber,
                    password: studentData.password, // Будет захеширован в хуке
                    birthDate: studentData.birthDate,
                    gender: studentData.gender
                });

                console.log(`✅ Создан студент: ${studentData.firstName} ${studentData.lastName}`);
            } else {
                console.log(`⏭️ Студент уже существует: ${studentData.firstName} ${studentData.lastName}`);
            }
        }

        console.log('🎉 База данных успешно заполнена!');

    } catch (error) {
        console.error('❌ Ошибка при заполнении базы данных:', error);
    }
}
