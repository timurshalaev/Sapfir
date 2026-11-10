const reviews = [
  {
    text: 'Печатали футболки на корпоратив. Сделали быстро, печать ровная, цвета совпали с макетом.',
    name: 'Алексей',
    role: 'Мероприятие, Тирасполь',
  },
  {
    text: 'Заказывали кружки и пакеты для магазина. Удобно, что можно отследить статус заказа на сайте.',
    name: 'Марина',
    role: 'Магазин',
  },
  {
    text: 'Нужен был небольшой тираж худи. Помогли с макетом и уложились в срок.',
    name: 'Игорь',
    role: 'Компания',
  },
  // ===== Копируй блок ниже, чтобы добавить новый отзыв =====
  // {
  //   text: 'Текст отзыва',
  //   name: 'Имя',
  //   role: 'Кто / откуда',
  // },
]

export default function Reviews() {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Отзывы
          </h1>
          <p className="text-slate-500">
            Что говорят клиенты о печати и работе с нами
          </p>
        </div>

        <div className="space-y-5">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="bg-white border border-slate-200 rounded-2xl p-6"
            >
              <p className="text-slate-700 leading-relaxed mb-4">
                «{r.text}»
              </p>
              <div className="font-semibold text-slate-900 text-sm">{r.name}</div>
              <div className="text-xs text-slate-500 mt-0.5">{r.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}