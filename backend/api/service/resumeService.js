import { Student, Organization, Employee, Resume } from "../../database/dbTables.js";

export const createResume = async (resumeData, studentId) => {
  try {
    // Преобразуем массивы в строки для хранения в базе
    const processedData = {
      ...resumeData,
      skills: JSON.stringify(resumeData.skills || []),
      experience: JSON.stringify(resumeData.experience || []),
      achievements: JSON.stringify(resumeData.achievements || []),
      languages: JSON.stringify(resumeData.languages || []),
      student_id: studentId
    };

    const newResume = await Resume.create(processedData);
    return newResume;
  } catch (error) {
    throw new Error(`Ошибка создания резюме: ${error.message}`);
  }
};

export const getResumesByStudentId = async (studentId) => {
  try {
    const resumes = await Resume.findAll({
      where: { student_id: studentId },
      include: [{ model: Student }]
    });
    
    // Преобразуем JSON строки обратно в массивы
    return resumes.map(resume => ({
      ...resume.toJSON(),
      skills: JSON.parse(resume.skills || '[]'),
      experience: JSON.parse(resume.experience || '[]'),
      achievements: JSON.parse(resume.achievements || '[]'),
      languages: JSON.parse(resume.languages || '[]')
    }));
  } catch (error) {
    throw new Error(`Ошибка получения резюме: ${error.message}`);
  }
};

