export function Aside(){
    return(
        <aside className="w-80 bg-orange-400/60 border-r border-gray-200 p-8 flex flex-col gap-6 ">
            <nav className="flex flex-col gap-3 font-semibold">
                <a href="#" className="text-orange-500 font-bold">Резюме</a>
                <a href="#" className="text-neutral-900">Архив резюме</a>
                <a href="#" className="text-neutral-900">Профориентация</a>
                <a href="#" className="text-neutral-900">Государственные услуги</a>
                <a href="#" className="text-neutral-900">Профессиональное обучение</a>
                <a href="#" className="text-neutral-900">Дневник-отчет по практике</a>
                <a href="#" className="text-neutral-900">Подписки</a>
                <a href="#" className="text-neutral-900">Избранные вакансии</a>
            </nav>
            <div className="mt-auto flex flex-col gap-2 text-sm text-neutral-700">
                <a href="#">Связаться с карьерным центром</a>
                <a href="#">Помощь</a>
                <a href="#" className="text-red-500">Выход</a>
            </div>
        </aside>
    )
}

