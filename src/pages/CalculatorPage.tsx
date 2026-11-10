import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { services } from '../data/services'

export default function CalculatorPage() {
  const navigate = useNavigate()
  const [productId, setProductId] = useState(services[0].id)
  const [qty, setQty] = useState(50)
  const [colors, setColors] = useState(1)
  const [sides, setSides] = useState(1)

  const product = services.find((s) => s.id === productId)!

  const unitPrice = Math.round(
    product.priceFrom *
      (1 + (colors - 1) * 0.28) *
      (sides === 2 ? 1.55 : 1) *
      (qty < 30 ? 1.45 : qty < 100 ? 1.12 : qty < 300 ? 1 : 0.92)
  )

  const total = unitPrice * qty

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Калькулятор
          </h1>
          <p className="text-slate-500">
            Примерный расчёт в рублях ПМР. Окончательная цена после согласования макета.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 space-y-8 shadow-sm">
          {/* Тип изделия */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Тип изделия
            </label>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setProductId(s.id)}
                  className={`px-4 py-2.5 rounded-full text-sm font-medium transition ${
                    productId === s.id
                      ? 'bg-violet-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>

          {/* Тираж */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Тираж (шт.)
            </label>
            <input
              type="number"
              min={10}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value) || 0)}
              className="w-full border border-slate-200 rounded-2xl px-4 py-3.5 text-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
            />
          </div>

          {/* Цвета */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Количество цветов
            </label>
            <div className="flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5, 6].map((c) => (
                <button
                  key={c}
                  onClick={() => setColors(c)}
                  className={`w-12 h-12 rounded-xl font-semibold transition ${
                    colors === c
                      ? 'bg-violet-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Стороны */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Стороны печати
            </label>
            <div className="flex gap-3">
              {[1, 2].map((s) => (
                <button
                  key={s}
                  onClick={() => setSides(s)}
                  className={`flex-1 py-3.5 rounded-2xl font-medium transition ${
                    sides === s
                      ? 'bg-violet-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {s === 1 ? '1 сторона' : '2 стороны'}
                </button>
              ))}
            </div>
          </div>

          {/* Результат */}
          <div className="bg-violet-600 rounded-2xl p-6 text-white">
            <div className="text-violet-200 text-sm mb-1">Цена за 1 шт.</div>
            <div className="text-3xl font-bold mb-2">{unitPrice} </div>
            <div className="text-violet-100 font-medium text-lg">
              Итого: {total.toLocaleString('ru-RU')} руб. ПМР
            </div>
          </div>

          <button
            onClick={() =>
              navigate('/order', {
                state: { product: product.title, qty, total, unitPrice },
              })
            }
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-4 rounded-2xl transition"
          >
            Оформить заявку
          </button>
        </div>
      </div>
    </div>
  )
}