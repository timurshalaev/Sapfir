import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { getCurrentUser } from '../lib/auth'

interface User {
  id: string
}

interface OrderState {
  product?: string
  qty?: number
  total?: number
  unitPrice?: number
}

export default function Order() {
  const location = useLocation()
  const state = location.state as OrderState | null

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [orderId, setOrderId] = useState('')
  const [user, setUser] = useState<User | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getCurrentUser().then(setUser)
  }, [])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!name.trim() || !phone.trim()) {
      setError('Укажите имя и телефон')
      return
    }

    setLoading(true)

    const orderNumber = 'SP-' + Date.now().toString().slice(-6)

    const { error } = await supabase.from('orders').insert({
      user_id: user?.id || null,
      order_number: orderNumber,
      customer_name: name,
      customer_phone: phone,
      product: state?.product || null,
      quantity: state?.qty || null,
      total_price: state?.total || null,
      unit_price: state?.unitPrice || null,
      comment: comment || null,
      status: 'received',
    })

    setLoading(false)

    if (error) {
      setError(error.message)
      return
    }

    setOrderId(orderNumber)
    setSent(true)
  }

  if (sent) {
    return (
      <div className="bg-white min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center py-16">
          <div className="w-16 h-16 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-3">Заявка отправлена</h1>
          <p className="text-slate-500 mb-1">
            Номер заявки: <span className="font-semibold text-slate-800">{orderId}</span>
          </p>
          <p className="text-slate-500 mb-8">
            Мы свяжемся с вами в ближайшее время.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/"
              className="inline-flex justify-center bg-violet-600 hover:bg-violet-700 text-white font-medium px-6 py-3 rounded-full transition"
            >
              На главную
            </Link>
            <Link
              to="/status"
              className="inline-flex justify-center border border-slate-200 text-slate-700 font-medium px-6 py-3 rounded-full hover:border-slate-300 transition"
            >
              Проверить статус
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Оформление заявки
          </h1>
          <p className="text-slate-500">
            Заполните форму — мы перезвоним и уточним детали
          </p>
        </div>

        {!user && (
          <div className="bg-violet-50 border border-violet-100 rounded-2xl p-4 mb-6 text-sm text-violet-800">
            Чтобы отслеживать заказ в личном кабинете,{' '}
            <Link to="/login" className="font-semibold underline">войдите</Link> или{' '}
            <Link to="/register" className="font-semibold underline">зарегистрируйтесь</Link>.
          </div>
        )}

        {state?.product && (
          <div className="bg-violet-50 border border-violet-100 rounded-2xl p-5 mb-8">
            <div className="text-sm text-violet-700">
              {state.product} × {state.qty} шт.
            </div>
            <div className="font-bold text-slate-900 mt-1 text-lg">
              ≈ {state.total?.toLocaleString('ru-RU')} руб. ПМР
            </div>
          </div>
        )}

        <form onSubmit={submit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Ваше имя *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
             className="w-full border border-slate-200 rounded-2xl px-4 py-3.5 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="Иван Иванов"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Телефон *</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-slate-200 rounded-2xl px-4 py-3.5 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="+373 XXX XX XXX"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Комментарий</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              className="w-full border border-slate-200 rounded-2xl px-4 py-3.5 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="Цвета, сроки, особенности макета..."
            />
          </div>

          {/* Вот здесь показывается ошибка */}
          {error && (
            <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white font-medium py-4 rounded-2xl transition"
          >
            {loading ? 'Отправка...' : 'Отправить заявку'}
          </button>
        </form>
      </div>
    </div>
  )
}