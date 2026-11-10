import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { getCurrentUser } from '../lib/auth'

const statusLabels: Record<string, string> = {
  received: 'Заявка получена',
  design: 'Макет согласован',
  printing: 'В печати',
  ready: 'Готово к выдаче',
  done: 'Выдано',
}

const statusColors: Record<string, string> = {
  received: 'bg-slate-100 text-slate-700',
  design: 'bg-blue-100 text-blue-700',
  printing: 'bg-violet-100 text-violet-700',
  ready: 'bg-amber-100 text-amber-700',
  done: 'bg-green-100 text-green-700',
}

export default function MyOrders() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    async function load() {
      const currentUser = await getCurrentUser()
      setUser(currentUser)

      if (!currentUser) {
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', currentUser.id)
        .order('created_at', { ascending: false })

      if (!error && data) {
        setOrders(data)
      }
      setLoading(false)
    }

    load()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-slate-500">
        Загрузка...
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-3">Нужно войти</h1>
          <p className="text-slate-500 mb-6">Чтобы видеть свои заказы, войдите в аккаунт</p>
          <Link
            to="/login"
            className="inline-flex bg-violet-600 hover:bg-violet-700 text-white font-medium px-6 py-3 rounded-full"
          >
            Войти
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Мои заказы</h1>
        <p className="text-slate-500 mb-10">История ваших заявок</p>

        {orders.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-200 rounded-3xl">
            <p className="text-slate-500 mb-4">У вас пока нет заказов</p>
            <Link to="/calculator" className="text-violet-600 font-medium hover:underline">
              Рассчитать стоимость →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-slate-200 rounded-2xl p-5 hover:border-slate-300 transition"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="font-semibold text-slate-900">
                      {order.order_number}
                    </div>
                    <div className="text-sm text-slate-500 mt-0.5">
                      {new Date(order.created_at).toLocaleDateString('ru-RU')}
                    </div>
                  </div>
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full ${
                      statusColors[order.status] || 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {statusLabels[order.status] || order.status}
                  </span>
                </div>

                <div className="text-sm text-slate-700">
                  {order.product && (
                    <div>
                      {order.product}
                      {order.quantity ? ` × ${order.quantity} шт.` : ''}
                    </div>
                  )}
                  {order.total_price && (
                    <div className="font-medium mt-1">
                      {order.total_price.toLocaleString('ru-RU')} руб ПМР
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}