import bcrypt from 'bcrypt';
import {sequelize} from './databaseOn.js'
import { DataTypes } from 'sequelize';

export const Student = sequelize.define('Student', {
    firstName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    birthDate: {
        type: DataTypes.DATEONLY,
        allowNull: true,
    },
    gender: {
        type: DataTypes.STRING,
        allowNull: true,
    }
}, {
    tableName: 'student',
    timestamps: true,
    hooks: {
        beforeCreate: async (student) => {
            if (student.password) {
                const salt = await bcrypt.genSalt(10);
                student.password = await bcrypt.hash(student.password, salt);
            }
        },
        beforeUpdate: async (student) => {
            if (student.changed('password')) {
                const salt = await bcrypt.genSalt(10);
                student.password = await bcrypt.hash(student.password, salt);
            }
        }
    }
});

export const University = sequelize.define('University', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    city: {
        type: DataTypes.STRING,
        allowNull: false
    }
}, {
    tableName: 'university',
    timestamps: true,
});

export const Faculty = sequelize.define('Faculty', {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    universityId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'university', // ✅ Исправлено: используем tableName
            key: 'id'
        }
    }
}, {
    tableName: 'faculty',
    timestamps: true,
});

export const Specialty = sequelize.define('Specialty', {
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    facultyId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'faculty', // ✅ Исправлено: используем tableName
            key: 'id'
        }
    }
}, {
    tableName: 'specialty',
    timestamps: true
});

export const Organization = sequelize.define('Organization', {
    orgName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    bin: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, // ✅ Добавил unique
    },
    orgEmail: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    orgPhone: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    industry: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    location: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    contactPerson: {
        type: DataTypes.STRING,
        allowNull: true,
    }
}, {
    tableName: 'organization',
    timestamps: true,
    hooks: {
        beforeCreate: async (org) => {
            if (org.password) { // ✅ Добавил проверку
                const salt = await bcrypt.genSalt(10);
                org.password = await bcrypt.hash(org.password, salt);
            }
        },
        beforeUpdate: async (org) => {
            if (org.changed('password')) {
                const salt = await bcrypt.genSalt(10);
                org.password = await bcrypt.hash(org.password, salt);
            }
        }
    }
});

export const Employee = sequelize.define('Employee', {
    firstName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    lastName: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    middleName: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: false,
        validate: {
            isEmail: true,
        },
    },
    phoneNumber: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    position: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    organizationId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'organization', // ✅ Исправлено: используем tableName
            key: 'id'
        }
    }
}, {
    tableName: 'employee',
    timestamps: true,
    hooks: {
        beforeCreate: async (emp) => {
            if (emp.password) {
                const salt = await bcrypt.genSalt(10);
                emp.password = await bcrypt.hash(emp.password, salt);
            }
        },
        beforeUpdate: async (emp) => {
            if (emp.changed('password')) {
                const salt = await bcrypt.genSalt(10);
                emp.password = await bcrypt.hash(emp.password, salt);
            }
        }
    }
});

export const Education = sequelize.define('Education', {
    yearStart: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    yearEnd: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    studentId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'student', // ✅ Исправлено: используем tableName
            key: 'id'
        }
    },
    universityId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'university', // ✅ Исправлено: используем tableName
            key: 'id'
        }
    },
    facultyId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'faculty', // ✅ Исправлено: используем tableName
            key: 'id'
        }
    },
    specialtyId: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'specialty', // ✅ Исправлено: используем tableName
            key: 'id'
        }
    }
}, {
    tableName: 'education',
    timestamps: true
});

// ===== АССОЦИАЦИИ =====

// Organization <-> Employee
Organization.hasMany(Employee, {
    foreignKey: 'organizationId',
    as: 'employees'
});
Employee.belongsTo(Organization, {
    foreignKey: 'organizationId',
    as: 'organization'
});

// University <-> Faculty
University.hasMany(Faculty, {
    foreignKey: 'universityId',
    as: 'faculties'
});
Faculty.belongsTo(University, {
    foreignKey: 'universityId',
    as: 'university'
});

// Faculty <-> Specialty
Faculty.hasMany(Specialty, {
    foreignKey: 'facultyId',
    as: 'specialties'
});
Specialty.belongsTo(Faculty, {
    foreignKey: 'facultyId',
    as: 'faculty'
});

// Student <-> Education
Student.hasMany(Education, {
    foreignKey: 'studentId',
    as: 'educations'
});
Education.belongsTo(Student, {
    foreignKey: 'studentId',
    as: 'student'
});

// Education <-> University
Education.belongsTo(University, {
    foreignKey: 'universityId',
    as: 'university'
});
University.hasMany(Education, {
    foreignKey: 'universityId',
    as: 'educations'
});

// Education <-> Faculty
Education.belongsTo(Faculty, {
    foreignKey: 'facultyId',
    as: 'faculty'
});
Faculty.hasMany(Education, {
    foreignKey: 'facultyId',
    as: 'educations'
});

// Education <-> Specialty
Education.belongsTo(Specialty, {
    foreignKey: 'specialtyId',
    as: 'specialty'
});
Specialty.hasMany(Education, {
    foreignKey: 'specialtyId',
    as: 'educations'
});

// ✅ Функция синхронизации с правильным порядком
export const syncDatabase = async () => {
    try {
        // Отключаем проверку внешних ключей временно
        await sequelize.query('SET foreign_key_checks = 0', { raw: true }).catch(() => {});

        // Синхронизируем в правильном порядке
        await Student.sync({ force: false });
        await University.sync({ force: false });
        await Organization.sync({ force: false });
        await Faculty.sync({ force: false });
        await Employee.sync({ force: false });
        await Specialty.sync({ force: false });
        await Education.sync({ force: false });

        // Включаем проверку внешних ключей обратно
        await sequelize.query('SET foreign_key_checks = 1', { raw: true }).catch(() => {});

        console.log('✅ База данных синхронизирована');
    } catch (error) {
        console.error('❌ Ошибка синхронизации базы данных:', error);
        throw error;
    }
};

