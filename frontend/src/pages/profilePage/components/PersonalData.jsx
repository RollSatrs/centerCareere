import React, { useState } from 'react';
import { DatePicker, Flex, Radio, Space, Button} from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';


const genderOptions = [
    { label: '👨 Мужской', value: 'Мужской' },
    { label: '👩 Женский', value: 'Женский' }
];

dayjs.extend(customParseFormat);
const dateFormat = 'YYYY-MM-DD';
function NewDatePicker() {
    return (
        <DatePicker
            format={dateFormat}
            className="w-full"
        />
    );

}

function NewGnderAdd({setAddGender}){
    const [selectedGender, setSelectedGender] = useState(null);
    return(
        <div>
            <div className="mb-3">
                <h4 className="text-sm font-medium text-gray-700 mb-2">
                    🎯 Выберите ваш пол:
                </h4>
            </div>
            <Flex vertical gap="small">
                <Radio.Group
                    block
                    options={genderOptions}
                    value={selectedGender}
                    onChange={(e) => setSelectedGender(e.target.value)}
                    optionType="button"
                    size="large"
                    className="w-full"
                />

                <Space className="w-full mt-3">
                    <Button
                        onClick={() => setAddGender(false)}
                        className="flex-1"
                        size="large"
                    >
                        Отмена
                    </Button>
                    <Button
                        type="primary"
                        onClick={async () => {
                            const token = localStorage.getItem('token')
                            const response =await fetch('http://localhost:3000/api/profile/gender', {
                                method: 'PUT',
                                headers: {
                                    'Content-Type': 'application/json',
                                    'Authorization': `Bearer ${token}`
                                },
                                body: JSON.stringify({ gender: selectedGender })
                            })
                            if (!response.ok) {
                                const errorData = await response.json();
                                console.error('Ошибка при обновлении пола:', errorData);
                                return;
                            }
                            const result = await response.json();
                            console.log('Пол успешно обновлён:', result);
                            // console.log('Сохранить пол:', selectedGender);
                            setAddGender(false);
                            }
                        }
                        disabled={!selectedGender}
                        className="flex-1 bg-purple-500 hover:bg-purple-600"
                        size="large"
                    >
                        Сохранить
                    </Button>
                </Space>
            </Flex>
        </div>
    )
}

function DateForm({setAddBirthDay}){
    return(
        <div className="mt-3 p-3 bg-orange-200/60 rounded-lg">
            <label className="block text-sm font-medium text-gray-700 mb-2">
            Выберите дату рождения:
            </label>
            <NewDatePicker/>
            <div className="flex gap-2 mt-3">
            <button
                onClick={() => setAddBirthDay(false)}
                className="px-3 py-1 bg-gray-500 hover:bg-gray-600 text-white text-sm rounded-lg transition-colors"
            >
                Отмена
            </button>
            <button
                onClick={() => {
                // Здесь добавить логику сохранения даты
                console.log('Сохранить дату:', selectedDate);
                setAddBirthDay(false);
                }}
                className="px-3 py-1 bg-orange-500 hover:bg-orange-600 text-white text-sm rounded-lg transition-colors"
            >
                Сохранить
            </button>
            </div>
        </div>

    )
}

export function PersonalData({date}){
    const [addBirthDay, setAddBirthDay] = useState(false)
    const [addGender, setAddGender] = useState(false)

    return(
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100">
            <div className="flex items-center mb-4">

                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">👤</span>
                </div>
                <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Личные данные</h3>
                <p className="text-sm text-gray-500">Основная информация</p>
                </div>
            </div>
            <div className="space-y-3">
                <div className="flex justify-between">
                <span className="text-gray-600">Имя:</span>
                <span className="font-medium">{date?.firstName || 'Не указано'}</span>
                </div>
                <div className="flex justify-between">
                <span className="text-gray-600">Фамилия:</span>
                <span className="font-medium">{date?.lastName || 'Не указано'}</span>
                </div>
                <div className="flex justify-between">
                <span className="text-gray-600">Email:</span>
                <span className="font-medium text-blue-600">{date?.email || 'Не указано'}</span>
                </div>
                <div className="flex justify-between">
                <span className="text-gray-600">Телефон:</span>
                <span className="font-medium">{date?.phoneNumber || 'Не указано'}</span>
                </div>
                <div className="flex justify-between">
                <span className="text-gray-600">Дата рождения:</span>
                <span className="font-medium">{date?.birthDate || <button className="px-3 py-1 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors" onClick={() =>{setAddBirthDay(true)}} >Добавить</button>}</span>
                </div>

                {/* ✅ Добавляем DatePicker здесь */}
                {
                    addBirthDay === true && (<DateForm setAddBirthDay={setAddBirthDay}/>)
                }

                <div className="flex justify-between">
                <span className="text-gray-600">Пол:</span>
                <span className="font-medium">{date?.gender || <button className='px-3 py-1 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors' onClick={() =>{setAddGender(true)}} >Добавить</button>}</span>
                </div>
                {
                    addGender === true && (<NewGnderAdd setAddGender={setAddGender}/>)
                }
            </div>
        </div>

    )
}