import { sequelize } from './database/databaseOn.js';
import { Student, Organization, Employee } from './database/dbTables.js';

async function clearAllTables() {
  try {
    await sequelize.authenticate();
    console.log('✅ Подключение к базе данных установлено');

    // Удаляем все данные из таблиц (но не сами таблицы)
    // Используем CASCADE для удаления связанных записей

    await sequelize.query('TRUNCATE TABLE "employee", "student", "organization" CASCADE');
    console.log('✅ Очищены все таблицы с CASCADE');

    console.log('🎉 Все таблицы успешно очищены!');
    console.log('📝 Структура таблиц сохранена');

    await sequelize.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Ошибка:', error);
    process.exit(1);
  }
}

clearAllTables();
