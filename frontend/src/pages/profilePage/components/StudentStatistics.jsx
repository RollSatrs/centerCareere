export function StudentStatistics({date}){
  return(
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100">
      <div className="flex items-center mb-4">
        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
          <span className="text-2xl">📊</span>
        </div>
        <div className="ml-4">
          <h3 className="text-lg font-semibold text-gray-900">Статистика</h3>
          <p className="text-sm text-gray-500">Активность профиля</p>
        </div>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-600">Резюме:</span>
          <span className="font-medium text-green-600">{date?.resumes?.length || 0}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Просмотры:</span>
          <span className="font-medium">{date?.profile_views || 0}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Отклики:</span>
          <span className="font-medium">{date?.applications || 0}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Рейтинг:</span>
          <div className="flex items-center">
            <span className="font-medium mr-1">{date?.rating || '0.0'}</span>
            <span className="text-yellow-400">⭐</span>
          </div>
        </div>
      </div>
    </div>

  )
}