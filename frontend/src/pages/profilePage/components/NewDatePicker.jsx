import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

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

export function DateForm({setAddBirthDay}){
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
    