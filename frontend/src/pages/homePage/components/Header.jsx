import React, { useState, useEffect } from 'react';

export function Header() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');

  // Имитация запроса email из базы (замени на реальный fetch)
  useEffect(() => {
    // fetch('/api/user')...
    setEmail('rollanoffical05@gmail.com'); // здесь подставь email из базы
  }, []);

  return (
    <header className="flex flex-col px-8 py-4 bg-transparent rounded-4xl backdrop-blur-md shadow-lg">
      <div className="flex items-center gap-4 justify-center">
        {/* <img src="/logo.png" alt="Логотип" className="h-20" /> */}
        <h1 className="text-amber-600 text-3xl font-black">CAREER NAVIGATOR</h1>
      </div>
      <nav className="flex gap-8 text-white font-medium justify-center mt-5">
        <a href="/profile">Мой кабинет</a>
        <a href="#">Вакансии</a>
        <a href="#">Услуги</a>
        <a href="#">Настройки</a>
      </nav>
    </header>
  );
}