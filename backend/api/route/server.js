import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import {authRouter} from './auth.js'
import {profileRouter} from './profile.js'
import {dashboardRouter} from './dashboard.js'
import organizationRoutes from './organizationRoutes.js'
import { sequelize } from '../../database/databaseOn.js'

dotenv.config()
const app = express()
const PORT = process.env.PORT || 3000

app.use(cors({
  origin: 'http://localhost:5173'
}
))
app.use(express.json())

// Публичные роуты (НЕ требуют токен)
app.use('/api/auth', authRouter)
console.log()
// Защищённые роуты (ТРЕБУЮТ токен)
app.use('/api/profile', profileRouter)
app.use('/api/dashboard', dashboardRouter)
app.use('/api/organization', organizationRoutes)

app.get('/', (req, res) => {
  res.send('👋 Сервер работает!');
});

// Функция запуска сервера с инициализацией БД
const startServer = async () => {
  try {
    // Проверяем подключение к базе данных
    await sequelize.authenticate();
    console.log('✅ Подключение к базе данных установлено');

    // Синхронизируем модели с базой данных
    await sequelize.sync({ alter: true });
    console.log('✅ Таблицы синхронизированы');

    // Запускаем сервер
    app.listen(PORT, () => {
      console.log(`🚀 Сервер запущен на порту ${PORT}`);
      console.log(`📋 Публичные роуты: http://localhost:${PORT}/api/auth/*`);
      console.log(`🔒 Защищённые роуты: http://localhost:${PORT}/api/profile/*, /api/dashboard/*`);
    });
  } catch (error) {
    console.error('❌ Ошибка запуска сервера:', error);
    process.exit(1);
  }
};

// Запуск сервера
startServer();