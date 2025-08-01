export function StudyData({date}){
    return(
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🎓</span>
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-semibold text-gray-900">Образование</h3>
                <p className="text-sm text-gray-500">Учебная информация</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Университет:</span>
                <span className="font-medium text-right">{date?.university || 'Не указано'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Курс:</span>
                <span className="font-medium">{date?.course ? `${date.course} курс` : 'Не указано'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Специальность:</span>
                <span className="font-medium text-right">{date?.speciality || 'Не указано'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">GPA:</span>
                <span className="font-medium">{date?.gpa || 'Не указано'}</span>
              </div>
            </div>
        </div>
    )
}