import bcrypt from 'bcrypt';
import { Organization, Employee } from './database/dbTables.js';
import { sequelize } from './database/databaseOn.js';

async function createTestOrganizations() {
    try {
        // Подключаемся к базе данных
        await sequelize.authenticate();
        console.log('✅ Подключение к базе данных установлено');

        // Синхронизируем таблицы
        await sequelize.sync({ alter: true });
        console.log('✅ Таблицы синхронизированы');

        // Создаем тестовые организации
        const organizations = [
            {
                organizationName: 'Яндекс',
                email: 'hr@yandex.ru',
                password: 'yandex123',
                phone: '+7 (495) 739-70-00',
                website: 'https://yandex.ru',
                description: 'Российская транснациональная IT-компания, владеющая одноимённой системой поиска.',
                industry: 'IT/Технологии',
                address: 'Москва, ул. Льва Толстого, 16',
                employees: [
                    {
                        firstName: 'Анна',
                        lastName: 'Петрова',
                        email: 'anna.petrova@yandex.ru',
                        password: 'anna123',
                        position: 'HR Manager',
                        phone: '+7 (495) 739-71-01'
                    },
                    {
                        firstName: 'Михаил',
                        lastName: 'Иванов',
                        email: 'mikhail.ivanov@yandex.ru',
                        password: 'mikhail123',
                        position: 'Technical Recruiter',
                        phone: '+7 (495) 739-71-02'
                    }
                ]
            },
            {
                organizationName: 'Сбербанк',
                email: 'hr@sberbank.ru',
                password: 'sber123',
                phone: '+7 (495) 500-55-50',
                website: 'https://sberbank.ru',
                description: 'Крупнейший банк России и Восточной Европы.',
                industry: 'Банки/Финансы',
                address: 'Москва, ул. Вавилова, 19',
                employees: [
                    {
                        firstName: 'Елена',
                        lastName: 'Сидорова',
                        email: 'elena.sidorova@sberbank.ru',
                        password: 'elena123',
                        position: 'Head of IT Recruitment',
                        phone: '+7 (495) 500-55-51'
                    }
                ]
            },
            {
                organizationName: 'VK',
                email: 'hr@vk.com',
                password: 'vk123',
                phone: '+7 (812) 363-63-63',
                website: 'https://vk.company',
                description: 'Российская IT-компания, создающая технологии для людей.',
                industry: 'IT/Социальные сети',
                address: 'Санкт-Петербург, Невский пр., 28',
                employees: [
                    {
                        firstName: 'Дмитрий',
                        lastName: 'Козлов',
                        email: 'dmitry.kozlov@vk.com',
                        password: 'dmitry123',
                        position: 'Senior Recruiter',
                        phone: '+7 (812) 363-63-64'
                    }
                ]
            },
            {
                organizationName: 'Тинькофф',
                email: 'hr@tinkoff.ru',
                password: 'tinkoff123',
                phone: '+7 (495) 777-18-18',
                website: 'https://tinkoff.ru',
                description: 'Российский частный банк, предоставляющий услуги частным лицам и предприятиям.',
                industry: 'Банки/Финтех',
                address: 'Москва, 1-й Волоколамский пр., 10, стр. 1',
                employees: [
                    {
                        firstName: 'Ольга',
                        lastName: 'Романова',
                        email: 'olga.romanova@tinkoff.ru',
                        password: 'olga123',
                        position: 'IT Talent Acquisition Manager',
                        phone: '+7 (495) 777-18-19'
                    }
                ]
            },
            {
                organizationName: 'Mail.ru Group',
                email: 'hr@mail.ru',
                password: 'mailru123',
                phone: '+7 (495) 725-63-63',
                website: 'https://mail.ru',
                description: 'Российская интернет-компания, развивающая коммуникационные и развлекательные сервисы.',
                industry: 'IT/Интернет',
                address: 'Москва, Ленинградский пр., 39, стр. 79',
                employees: [
                    {
                        firstName: 'Александр',
                        lastName: 'Соколов',
                        email: 'alexander.sokolov@mail.ru',
                        password: 'alex123',
                        position: 'Lead Technical Recruiter',
                        phone: '+7 (495) 725-63-64'
                    }
                ]
            }
        ];

        console.log('🏢 Создаем тестовые организации...');

        for (const orgData of organizations) {
            // Хешируем пароль организации
            const hashedOrgPassword = await bcrypt.hash(orgData.password, 10);

            // Создаем организацию
            const organization = await Organization.create({
                orgName: orgData.organizationName,
                bin: `BIN${Date.now()}${Math.floor(Math.random() * 1000)}`, // Генерируем уникальный БИН
                orgEmail: orgData.email,
                password: hashedOrgPassword,
                orgPhone: orgData.phone,
                industry: orgData.industry,
                location: orgData.address,
                contactPerson: orgData.employees[0]?.firstName + ' ' + orgData.employees[0]?.lastName
            });

            console.log(`✅ Создана организация: ${orgData.organizationName} (ID: ${organization.id})`);

            // Создаем сотрудников для каждой организации
            for (const empData of orgData.employees) {
                const hashedEmpPassword = await bcrypt.hash(empData.password, 10);

                const employee = await Employee.create({
                    firstName: empData.firstName,
                    lastName: empData.lastName,
                    email: empData.email,
                    password: hashedEmpPassword,
                    position: empData.position,
                    phoneNumber: empData.phone,
                    organizationId: organization.id
                });

                console.log(`   👤 Создан сотрудник: ${empData.firstName} ${empData.lastName} (${empData.position})`);
            }
        }

        console.log('\n🎉 Все тестовые организации и сотрудники созданы успешно!');
        console.log('\n📋 Данные для входа:');
        console.log('='.repeat(50));

        organizations.forEach((org, index) => {
            console.log(`\n${index + 1}. ${org.organizationName}:`);
            console.log(`   Организация: ${org.email} / ${org.password}`);
            org.employees.forEach(emp => {
                console.log(`   Сотрудник: ${emp.email} / ${emp.password} (${emp.position})`);
            });
        });

        console.log('\n💡 Используйте эти данные для входа в систему!');

    } catch (error) {
        console.error('❌ Ошибка создания тестовых данных:', error);
    } finally {
        await sequelize.close();
        console.log('🔐 Соединение с базой данных закрыто');
    }
}

// Запускаем создание тестовых данных
createTestOrganizations();
