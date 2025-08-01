

export function AchievementData({data}){
    return(
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🏆</span>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-semibold text-gray-900">Достижения</h3>
              <p className="text-sm text-gray-500">Награды и сертификаты</p>
            </div>
          </div>
          <div className="space-y-3">
            {data?.achievements?.length > 0 ? (
              data.achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-center p-3 bg-gray-50 rounded-lg"
                >
                  <span className="text-xl mr-3">🎖️</span>
                  <span className="font-medium">{achievement}</span>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <span className="text-4xl mb-2 block">🎯</span>
                <p className="text-gray-500">Достижения не указаны</p>
                <p className="text-sm text-gray-400">Добавьте свои награды и сертификаты</p>
              </div>
            )}
          </div>
        </div>
    )
}