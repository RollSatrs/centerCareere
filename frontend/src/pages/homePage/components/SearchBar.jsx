import React from 'react';

export function SearchBar() {
  return (
    <div className="flex items-center bg-white rounded-full shadow-lg px-6 py-4 max-w-3xl mx-auto mb-8">
      <select className="bg-transparent text-gray-700 font-medium px-4 py-2 rounded-full outline-none">
        <option>Ищу работу</option>
        <option>Ищу сотрудника</option>
      </select>
      <input
        type="text"
        placeholder="Профессия, компания или ключевое слово"
        className="flex-1 bg-transparent px-4 py-2 outline-none text-gray-700"
      />
      <button className="bg-orange-500 text-white font-bold px-8 py-2 rounded-full ml-4">Найти</button>
    </div>
  );
}