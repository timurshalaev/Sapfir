import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { getCurrentUser } from '../lib/auth'
  interface User {
    id: string
  }

  interface Order {
    id: string
    order_number: string
    customer_name: string
    customer_phone: string
    product?: string
    quantity?: number
    total_price?: number
    comment?: string
    status: string
    created_at: string
  }
  const statusLabels: Record<string, string> = {
    received: 'Заявка получена',
    design: 'Макет согласован',
    printing: 'В печати',
    ready: 'Готово к выдаче',
    done: 'Выдано',
  }

const statuses = ['received', 'design', 'printing', 'ready', 'done']

export default function Admin() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [error, setError] = useState('')
  useEffect(() => {
    async function load() {
      const currentUser = await getCurrentUser()
      setUser(currentUser)

      if (!currentUser) {
        setLoading(false)
        return
      }

      // Проверяем роль
      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', currentUser.id)
        .single()

      if (profile?.role !== 'admin') {
        setIsAdmin(false)
        setLoading(false)
        return
      }

      setIsAdmin(true)

      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })

      if (!error && data) {
        setOrders(data)
      }
      setLoading(false)
    }

    load()
  }, [])

  const updateStatus = async (orderId: string, newStatus: string) => {
    setError('')
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq('id', orderId)

     if (error) {
       setError(error.message)
        return
        }

    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    )
  }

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
          <Link to="/login" className="text-violet-600 font-medium">
            Войти →
          </Link>
        </div>
      </div>
    )
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-3">Доступ запрещён</h1>
          <p className="text-slate-500 mb-6">Эта страница только для администратора</p>
          <Link to="/" className="text-violet-600 font-medium">
            На главную →
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Админка</h1>
            <p className="text-slate-500 mt-1">Управление заказами</p>
          </div>
          <div className="text-sm text-slate-500">
            Всего заказов: <span className="font-semibold text-slate-800">{orders.length}</span>
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 text-sm px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        {orders.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-200 rounded-3xl text-slate-500">
            Заказов пока нет
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-slate-200 rounded-2xl p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="font-semibold text-slate-900 text-lg">
                      {order.order_number}
                    </div>
                    <div className="text-sm text-slate-500 mt-1">
                      {new Date(order.created_at).toLocaleString('ru-RU')}
                    </div>
                  </div>

                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    className="border border-slate-200 rounded-xl px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-violet-500"
                  >
                    {statuses.map((s) => (
                      <option key={s} value={s}>
                        {statusLabels[s]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-slate-500">Клиент:</span>{' '}
                    <span className="text-slate-800">{order.customer_name}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Телефон:</span>{' '}
                    <span className="text-slate-800">{order.customer_phone}</span>
                  </div>
                  {order.product && (
                    <div>
                      <span className="text-slate-500">Продукт:</span>{' '}
                      <span className="text-slate-800">
                        {order.product}
                        {order.quantity ? ` × ${order.quantity}` : ''}
                      </span>
                    </div>
                  )}
                  {order.total_price && (
                    <div>
                      <span className="text-slate-500">Сумма:</span>{' '}
                      <span className="font-medium text-slate-800">
                        {order.total_price.toLocaleString('ru-RU')} лей
                      </span>
                    </div>
                  )}
                </div>

                {order.comment && (
                  <div className="mt-3 text-sm text-slate-600 bg-slate-50 rounded-xl px-3 py-2">
                    {order.comment}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}