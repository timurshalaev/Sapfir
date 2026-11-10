import { useState } from 'react'
import { portfolio } from '../data/portfolio'

const categories = [
  { id: 'all', label: 'Все' },
  { id: 'tshirt', label: 'Футболки' },
  { id: 'mug', label: 'Кружки' },
  { id: 'hoodie', label: 'Худи' },
  { id: 'bag', label: 'Пакеты' },
  { id: 'promo', label: 'Промо' },
]

export default function Portfolio() {
  const [filter, setFilter] = useState('all')

  const items =
    filter === 'all'
      ? portfolio
      : portfolio.filter((p) => p.category === filter)

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="max-w-2xl mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Наши работы
          </h1>
          <p className="text-slate-500 leading-relaxed">
            Примеры печати для компаний и мероприятий. Скоро здесь будут фото реальных заказов студии.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                filter === c.id
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="group border border-slate-200 rounded-2xl overflow-hidden hover:border-violet-200 hover:shadow-md transition"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}