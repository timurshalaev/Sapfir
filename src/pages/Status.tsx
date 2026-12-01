import { useState } from 'react'
import { supabase } from '../lib/supabase'

const steps = [
  { key: 'received', label: 'Заявка получена' },
  { key: 'design', label: 'Макет согласован' },
  { key: 'printing', label: 'В печати' },
  { key: 'ready', label: 'Готово к выдаче' },
  { key: 'done', label: 'Выдано' },
]

export default function Status() {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [order, setOrder] = useState<any>(null)
  const [error, setError] = useState('')

  const checkStatus = async () => {
    if (!code.trim()) {
      setError('Введите номер заявки')
      return
    }

    setLoading(true)
    setError('')
    setOrder(null)

    const { data, error: fetchError } = await supabase
      .from('orders')
      .select('*')
      .eq('order_number', code.trim().toUpperCase())
      .single()

    setLoading(false)

    if (fetchError || !data) {
      setError('Заявка с таким номером не найдена')
      return
    }

    setOrder(data)
  }

  const currentStepIndex = order
    ? steps.findIndex((s) => s.key === order.status)
    : -1

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-14">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Статус заказа
          </h1>
          <p className="text-slate-500">
            Введите номер заявки (например SP-482193)
          </p>
        </div>

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            placeholder="SP-XXXXXX"
           className="flex-1 border border-slate-200 rounded-2xl px-4 py-3.5 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
            onKeyDown={(e) => e.key === 'Enter' && checkStatus()}
          />
          <button
            onClick={checkStatus}
            disabled={loading}
            className="bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white px-6 rounded-2xl font-medium transition"
          >
            {loading ? '...' : 'Проверить'}
          </button>
        </div>

        {error && (
         <div className="bg-red-100 border border-red-300 text-red-700 text-sm px-4 py-3 rounded-xl mb-6">
         {error}
        </div>
        )}

        {order && (
          <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8">
            <div className="text-sm text-slate-500 mb-8">
              Заявка <span className="font-semibold text-slate-800">{order.order_number}</span>
              {order.product && (
                <div className="mt-1 text-slate-600">
                  {order.product}
                  {order.quantity ? ` × ${order.quantity} шт.` : ''}
                </div>
              )}
            </div>

            <div className="space-y-0">
              {steps.map((step, index) => {
                const done = index <= currentStepIndex
                const current = index === currentStepIndex

                return (
                  <div key={step.key} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                          done
                            ? 'bg-violet-600 border-violet-600'
                            : 'bg-white border-slate-300'
                        }`}
                      />
                      {index < steps.length - 1 && (
                        <div
                          className={`w-0.5 h-12 ${
                            done ? 'bg-violet-600' : 'bg-slate-200'
                          }`}
                        />
                      )}
                    </div>
                    <div
                      className={`pb-10 ${
                        current
                          ? 'font-semibold text-slate-900'
                          : done
                          ? 'text-slate-700'
                          : 'text-slate-400'
                      }`}
                    >
                      {step.label}
                      {current && (
                        <span className="ml-2 text-xs bg-violet-100 text-violet-700 px-2.5 py-0.5 rounded-full font-medium">
                          сейчас
                        </span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}