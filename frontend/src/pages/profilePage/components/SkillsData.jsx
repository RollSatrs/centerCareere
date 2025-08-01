export function SkillsData({data}){
    return(
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100 mb-6">
        <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
            <span className="text-2xl">🛠️</span>
            </div>
            <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900">Навыки и компетенции</h3>
            <p className="text-sm text-gray-500">Технические и soft skills</p>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
            <h4 className="font-medium text-gray-900 mb-3">Технические навыки</h4>
            <div className="flex flex-wrap gap-2">
                {data?.skills?.length > 0 ? (
                data.skills.map((skill, index) => (
                    <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full"
                    >
                    {skill}
                    </span>
                ))
                ) : (
                <span className="text-gray-500 text-sm">Навыки не указаны</span>
                )}
            </div>
            </div>
            <div>
            <h4 className="font-medium text-gray-900 mb-3">Языки</h4>
            <div className="flex flex-wrap gap-2">
                {data?.languages?.length > 0 ? (
                data.languages.map((language, index) => (
                    <span
                    key={index}
                    className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full"
                    >
                    {language}
                    </span>
                ))
                ) : (
                <span className="text-gray-500 text-sm">Языки не указаны</span>
                )}
            </div>
            </div>
        </div>
        </div>

    )
}