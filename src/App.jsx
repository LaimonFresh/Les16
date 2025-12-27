import React from "react";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-purple-700 via-pink-600 to-orange-400 text-white font-sans">
      <div className="max-w-6xl mx-auto px-4 pt-10 pb-24">
        <header className="flex flex-col items-center text-center gap-4">
          <span className="px-4 py-2 rounded-full bg-white/20 shadow-lg shadow-pink-500/40 backdrop-blur text-sm uppercase tracking-widest">
            Курс чтения для младших школьников
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-[0_5px_25px_rgba(255,255,255,.35)]">
            Read-Up! — мягкий старт в английское чтение
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl">
            Без перегруза, слёз и страха ошибок. Игровые занятия, понятные правила чтения,
            доброжелательная атмосфера и уверенность в результате.
          </p>
        </header>

        <section className="mt-14 grid md:grid-cols-2 gap-10">
          <div className="bg-white text-gray-900 rounded-3xl shadow-2xl shadow-pink-500/40 p-6 md:p-8 border border-white/40">
            <h2 className="text-3xl font-bold mb-4">Курс «Read-Up!»</h2>
            <p className="leading-relaxed mb-3">Ваш ребёнок знает буквы, но читает по слогам и быстро устаёт?</p>
            <p className="leading-relaxed mb-3">
              Помогаем младшим школьникам уверенно и с интересом читать на английском — без слёз и страха ошибок.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>быстро узнавать буквы и сочетания;</li>
              <li>читать короткие тексты и понимать смысл;</li>
              <li>правильно озвучивать слова из школы и ДЗ;</li>
              <li>чувствовать уверенность и получать лучшие отметки.</li>
            </ul>
          </div>

          <div className="bg-white/15 rounded-3xl p-6 md:p-8 shadow-2xl shadow-purple-700/40 border border-white/30">
            <h3 className="text-2xl font-bold mb-4">Для кого курс?</h3>
            <p className="mb-2">📌 Первая группа: 1–2 класс</p>
            <p>📌 Вторая группа: 3–4 класс</p>

            <h3 className="text-2xl font-bold mt-8 mb-4">Что потребуется?</h3>
            <ul className="list-disc pl-6 space-y-1">
              <li>Компьютер / ноутбук + наушники</li>
              <li>Стабильный интернет</li>
              <li>Zoom</li>
            </ul>
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-4xl font-extrabold text-center mb-10">📚 Программа курса</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "1. Знакомство с буквами и звуками",
              "2. Открытый слог (V + e)",
              "3. Закрытый слог (V + C)",
              "4. Типы слога с R",
              "5. Частотные буквосочетания",
              "6. Правила чтения согласных",
              "7. Чтение текстов",
              "8. Закрепление и пробелы"
            ].map((t, i) => (
              <div key={i} className="bg-white text-gray-900 rounded-2xl p-5 shadow-xl hover:scale-[1.02] transition">
                <p className="font-semibold">{t}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 bg-white/20 rounded-3xl p-8 border border-white/40 shadow-2xl">
          <h2 className="text-3xl font-bold mb-6">✨ Почему курс особенный?</h2>
          <ul className="list-disc pl-6 space-y-2 text-white/95">
            <li>Решает реальные трудности детей и родителей</li>
            <li>Шаг за шагом от звуков до чтения текстов</li>
            <li>Каждый блок — измеримый результат</li>
            <li>Формирует уверенность ребёнка</li>
          </ul>
        </section>

        <section className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl text-gray-900 p-8 shadow-2xl">
            <h2 className="text-3xl font-bold mb-4">🕒 Расписание</h2>
            <p className="mb-2">Пн, Ср, Пт 14:00–14:50 (1–2 класс)</p>
            <p>Вт, Чт, Сб 11:00–11:50 (3–4 класс)</p>
          </div>

          <div className="bg-white rounded-3xl text-gray-900 p-8 shadow-2xl">
            <h2 className="text-3xl font-bold mb-4">💳 Стоимость</h2>
            <p className="mb-2 font-semibold">Абонемент (1 месяц) — 8 000 руб</p>
            <p>Разовое занятие — 900 руб</p>
          </div>
        </section>

        <section className="mt-20 text-center">
          <h2 className="text-4xl font-extrabold mb-4">📢 Набор открыт!</h2>
          <p className="text-lg max-w-3xl mx-auto mb-8">
            Группы маленькие — до 6 детей. Места ограничены!
          </p>

          <a
            href="#contact"
            className="inline-block px-10 py-5 text-xl font-bold bg-yellow-300 text-gray-900 rounded-full shadow-[0_0_25px_rgba(255,255,255,.9)] hover:scale-105 transition"
          >
            Записаться на курс
          </a>
        </section>

        <footer id="contact" className="mt-24 bg-white/20 rounded-3xl p-8 border border-white/40 text-center">
          <h3 className="text-2xl font-bold mb-2">Контакты</h3>
          <p className="text-lg">Телефон: 1(234)456-78-89</p>
          <p className="text-lg">E-mail: kat@ya.cim</p>
        </footer>
      </div>
    </div>
  );
}
