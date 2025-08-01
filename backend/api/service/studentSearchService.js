import { Student } from '../../database/dbTables.js';
import { Op } from 'sequelize';

// ИИ логика для поиска студентов
export class StudentSearchAI {

    // Основной метод поиска студентов по запросу организации
    static async searchStudents(query, filters = {}) {
        try {
            const {
                skills = [],
                minGPA = 0,
                maxGPA = 5,
                course = [],
                university = '',
                experience = false
            } = filters;

            // Базовый поиск в базе данных
            const whereCondition = {};

            // Фильтр по университету
            if (university) {
                whereCondition.university = {
                    [Op.iLike]: `%${university}%`
                };
            }

            const students = await Student.findAll({
                where: whereCondition,
                attributes: { exclude: ['password'] }
            });

            // ИИ анализ и ранжирование
            const rankedStudents = this.rankStudentsByQuery(students, query, filters);

            return rankedStudents.slice(0, 10); // Возвращаем топ-10

        } catch (error) {
            throw new Error(`Ошибка поиска студентов: ${error.message}`);
        }
    }

    // Ранжирование студентов по релевантности
    static rankStudentsByQuery(students, query, filters) {
        const queryLower = query.toLowerCase();
        const queryWords = queryLower.split(/\s+/);

        return students.map(student => {
            let score = 0;
            const reasons = [];

            // Анализ имени и фамилии
            const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
            if (queryWords.some(word => fullName.includes(word))) {
                score += 10;
                reasons.push('Совпадение по имени');
            }

            // Анализ навыков (эмулируем, так как пока нет в БД)
            const mockSkills = this.getMockSkills(student);
            const skillMatches = this.analyzeSkills(mockSkills, queryWords);
            score += skillMatches.score;
            if (skillMatches.matches.length > 0) {
                reasons.push(`Навыки: ${skillMatches.matches.join(', ')}`);
            }

            // Анализ университета (эмулируем)
            const mockUniversity = this.getMockUniversity(student);
            if (queryWords.some(word => mockUniversity.toLowerCase().includes(word))) {
                score += 15;
                reasons.push(`Университет: ${mockUniversity}`);
            }

            // Анализ специальности (эмулируем)
            const mockSpecialty = this.getMockSpecialty(student);
            if (queryWords.some(word => mockSpecialty.toLowerCase().includes(word))) {
                score += 12;
                reasons.push(`Специальность: ${mockSpecialty}`);
            }

            // Анализ пола (если указан в запросе)
            if (queryLower.includes('мужчин') && student.gender === 'male') {
                score += 5;
                reasons.push('Соответствует полу');
            }
            if (queryLower.includes('женщин') && student.gender === 'female') {
                score += 5;
                reasons.push('Соответствует полу');
            }

            // Анализ возраста
            const age = this.calculateAge(student.birthDate);
            if (queryLower.includes('молодой') && age < 23) {
                score += 5;
                reasons.push('Молодой специалист');
            }
            if (queryLower.includes('опытный') && age > 24) {
                score += 5;
                reasons.push('Опытный специалист');
            }

            return {
                ...student.toJSON(),
                aiScore: score,
                matchReasons: reasons,
                mockData: {
                    skills: mockSkills,
                    university: mockUniversity,
                    specialty: mockSpecialty,
                    course: this.getMockCourse(student),
                    gpa: this.getMockGPA(student),
                    experience: this.getMockExperience(student),
                    projects: this.getMockProjects(student),
                    achievements: this.getMockAchievements(student)
                }
            };
        }).sort((a, b) => b.aiScore - a.aiScore);
    }

    // Анализ навыков
    static analyzeSkills(skills, queryWords) {
        const matches = [];
        let score = 0;

        for (const skill of skills) {
            const skillLower = skill.toLowerCase();
            for (const word of queryWords) {
                if (skillLower.includes(word) || word.includes(skillLower)) {
                    matches.push(skill);
                    score += 20;
                    break;
                }
            }
        }

        return { matches: [...new Set(matches)], score };
    }

    // Вычисление возраста
    static calculateAge(birthDate) {
        if (!birthDate) return 22; // Средний возраст студента
        const today = new Date();
        const birth = new Date(birthDate);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        return age;
    }

    // Моковые данные для демонстрации (потом заменить на реальные)
    static getMockSkills(student) {
        const skillSets = [
            ['JavaScript', 'React', 'Node.js', 'MongoDB'],
            ['Python', 'Machine Learning', 'TensorFlow', 'Data Science'],
            ['Java', 'Spring', 'Microservices', 'Docker'],
            ['UI/UX Design', 'Figma', 'Adobe Creative Suite', 'HTML/CSS'],
            ['C++', 'Algorithms', 'System Programming', 'Linux'],
            ['React Native', 'Flutter', 'iOS', 'Android'],
            ['DevOps', 'Kubernetes', 'AWS', 'Terraform'],
            ['Data Analytics', 'SQL', 'Power BI', 'Excel'],
            ['Cybersecurity', 'Penetration Testing', 'Network Security', 'Python'],
            ['Product Management', 'Agile', 'Scrum', 'Analytics']
        ];

        const index = Math.abs(student.id) % skillSets.length;
        return skillSets[index];
    }

    static getMockUniversity(student) {
        const universities = [
            'МГУ имени М.В. Ломоносова',
            'МФТИ',
            'НИУ ВШЭ',
            'ИТМО',
            'МГТУ имени Н.Э. Баумана',
            'СПбГУ',
            'МИФИ',
            'РЭУ имени Г.В. Плеханова',
            'МТУСИ'
        ];

        const index = Math.abs(student.id) % universities.length;
        return universities[index];
    }

    static getMockSpecialty(student) {
        const specialties = [
            'Прикладная математика и информатика',
            'Прикладные математика и физика',
            'Программная инженерия',
            'Дизайн',
            'Программное обеспечение ЭВМ и информационные технологии',
            'Информационные системы и технологии',
            'Экономика',
            'Информационная безопасность',
            'Менеджмент'
        ];

        const index = Math.abs(student.id) % specialties.length;
        return specialties[index];
    }

    static getMockCourse(student) {
        return Math.floor(Math.random() * 5) + 1; // 1-5 курс
    }

    static getMockGPA(student) {
        return (Math.random() * 2 + 3).toFixed(1); // 3.0-5.0
    }

    static getMockExperience(student) {
        const experiences = [
            'Стажировка в Яндексе, разработка веб-приложений',
            'ML-инженер в Сбербанке, анализ данных',
            'Backend разработчик в Mail.ru',
            'UX/UI дизайнер в студии Artemy Lebedev',
            'Системный программист в Kaspersky',
            'Mobile разработчик в Avito',
            'DevOps инженер в Тинькофф',
            'Аналитик данных в X5 Retail Group',
            'Стажер в Positive Technologies',
            'Product Manager стажер в VK'
        ];

        const index = Math.abs(student.id) % experiences.length;
        return experiences[index];
    }

    static getMockProjects(student) {
        const projectSets = [
            ['Интернет-магазин на React', 'API для мобильного приложения'],
            ['Система рекомендаций', 'Предсказание цен на недвижимость'],
            ['Микросервисная архитектура', 'REST API для банка'],
            ['Редизайн мобильного банка', 'Дизайн-система для стартапа'],
            ['Операционная система учебная', 'Компилятор языка программирования'],
            ['Мобильное приложение для доставки', 'Игра на Flutter'],
            ['CI/CD pipeline', 'Инфраструктура как код'],
            ['Анализ продаж ритейла', 'Дашборд для маркетинга'],
            ['Система обнаружения вторжений', 'Анализ уязвимостей'],
            ['Запуск нового продукта', 'Исследование пользователей']
        ];

        const index = Math.abs(student.id) % projectSets.length;
        return projectSets[index];
    }

    static getMockAchievements(student) {
        const achievementSets = [
            ['Победитель хакатона 2024', 'Стипендиат президента РФ'],
            ['Диплом с отличием', 'Публикация в международном журнале'],
            ['Сертификат Oracle Java', 'Призер олимпиады по программированию'],
            ['Победитель конкурса дизайна', 'Сертификат Google UX Design'],
            ['ACM ICPC финалист', 'Красный диплом'],
            ['Стипендия Яндекса', 'Хакатон мобильной разработки - 1 место'],
            ['AWS Certified', 'Kubernetes Administrator'],
            ['Диплом с отличием', 'Сертификат Microsoft Power BI'],
            ['CTF чемпион России', 'Сертификат CEH'],
            ['Product Manager сертификат', 'Стипендия Google']
        ];

        const index = Math.abs(student.id) % achievementSets.length;
        return achievementSets[index];
    }
}

// Функция для организации - поиск студентов
export async function searchStudentsForOrganization(query, filters = {}) {
    try {
        return await StudentSearchAI.searchStudents(query, filters);
    } catch (error) {
        throw new Error(`Ошибка поиска студентов: ${error.message}`);
    }
}
