import { Link } from 'react-router-dom'
import { services } from '../data/services'
import ServiceCard from '../components/ServiceCard'


export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-xs font-medium px-3 py-1.5 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-violet-500 rounded-full"></span>
              Тирасполь · ПМР
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-bold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Корпоративная печать<br />
              <span className="text-violet-600">без головной боли</span>
            </h1>

            <p className="text-lg text-slate-500 max-w-xl mb-10 leading-relaxed">
              Шелкография и брендирование продукции. Прозрачный расчёт в рублях, 
              понятные требования к макетам и отслеживание статуса заказа.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/calculator"
                className="inline-flex items-center justify-center bg-violet-600 hover:bg-violet-700 text-white font-medium px-7 py-3.5 rounded-full transition shadow-sm shadow-violet-200"
              >
                Рассчитать стоимость
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-medium px-7 py-3.5 rounded-full transition"
              >
                Смотреть услуги
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="border-y border-slate-100 bg-slate-50/60">
        <div className="max-w-6xl mx-auto px-4 py-7">
          <p className="text-center text-sm text-slate-400">
            Работаем с компаниями и организациями в ПМР · Тирасполь
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
              Что мы печатаем
            </h2>
            <p className="text-slate-500">
              Цены указаны от тиража 50 шт. в рублях
            </p>
          </div>
          <Link
            to="/services"
            className="text-sm font-medium text-violet-600 hover:text-violet-700 transition"
          >
            Все услуги →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-3">
              Как это работает
            </h2>
            <p className="text-slate-500 max-w-lg mx-auto">
              От заявки до готового тиража — простой и прозрачный процесс
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Заявка', text: 'Оставляете заявку или считаете стоимость в калькуляторе' },
              { step: '02', title: 'Макет', text: 'Согласовываем файл и параметры печати' },
              { step: '03', title: 'Печать', text: 'Запускаем тираж и держим вас в курсе статуса' },
              { step: '04', title: 'Готово', text: 'Забираете заказ или мы организуем доставку' },
            ].map((item) => (
              <div key={item.step}>
                <div className="text-sm font-mono text-violet-500 mb-3">{item.step}</div>
                <h3 className="font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features + example */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-4">
              Всё под контролем
            </h2>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Мы сделали процесс максимально прозрачным: вы всегда понимаете, 
              сколько стоит заказ и на каком он этапе.
            </p>

            <div className="space-y-5">
              {[
                { title: 'Калькулятор в рублях', text: 'Сразу видите ориентировочную стоимость' },
                { title: 'Требования к макетам', text: 'Понятные правила — меньше правок' },
                { title: 'Статус заказа', text: 'Отслеживаете этапы без лишних звонков' },
              ].map((f) => (
                <div key={f.title} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-violet-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">{f.title}</div>
                    <div className="text-sm text-slate-500">{f.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-violet-600 rounded-3xl p-8 text-white shadow-xl shadow-violet-200">
            <div className="text-sm text-violet-200 mb-2">Пример расчёта</div>
            <div className="text-2xl font-semibold mb-1">Футболки × 50 шт.</div>
            <div className="text-violet-200 text-sm mb-6">1 цвет · 1 сторона</div>
            <div className="text-4xl font-bold mb-1">4 250 рублей</div>
            <div className="text-violet-200 text-sm mb-8">≈ 85 рублей / шт.</div>
            <Link
              to="/calculator"
              className="inline-flex w-full justify-center bg-white text-violet-700 font-medium py-3.5 rounded-full hover:bg-violet-50 transition"
            >
              Посчитать свой тираж
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-4">
            Готовы запустить тираж?
          </h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">
            Оставьте заявку — мы перезвоним, уточним детали и подготовим точный расчёт.
          </p>
          <Link
            to="/order"
            className="inline-flex items-center justify-center bg-violet-600 hover:bg-violet-700 text-white font-medium px-8 py-3.5 rounded-full transition shadow-sm shadow-violet-200"
          >
            Оставить заявку
          </Link>
        </div>
      </section>

{/* Отзывы */}
<section className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
  <div className="text-center mb-12">
    <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-3">
      Нам доверяют
    </h2>
    <p className="text-slate-500">
      Отзывы клиентов из Тирасполя и ПМР
    </p>
  </div>

  <div className="grid md:grid-cols-2 gap-6 mb-10">
    {[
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
    ].map((r, i) => (
      <div
        key={i}
        className="bg-white border border-slate-200 rounded-2xl p-6"
      >
        <p className="text-slate-600 text-sm leading-relaxed mb-5">
          «{r.text}»
        </p>
        <div className="font-semibold text-slate-900 text-sm">{r.name}</div>
        <div className="text-xs text-slate-500 mt-0.5">{r.role}</div>
      </div>
    ))}
  </div>

  <div className="text-center">
    <Link
      to="/reviews"
      className="inline-flex items-center justify-center border border-slate-200 hover:border-violet-300 text-slate-700 hover:text-violet-700 font-medium px-6 py-3 rounded-full transition"
    >
      Больше отзывов →
    </Link>
  </div>
</section>


      {/* FAQ */}
<section className="border-t border-slate-100 bg-slate-50">
  <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
    <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-3 text-center">
      Частые вопросы
    </h2>
    <p className="text-slate-500 text-center mb-12">
      Ответы на то, что чаще всего спрашивают клиенты
    </p>

    <div className="space-y-3">
      {[
        {
          q: 'Какой минимальный тираж?',
          a: 'Обычно от 10–20 штук в зависимости от изделия. Точный минимум скажем при расчёте заявки.',
        },
        {
          q: 'Сколько времени занимает печать?',
          a: 'В среднем 3–7 рабочих дней после согласования макета. Срочные заказы обсуждаются отдельно.',
        },
        {
          q: 'Можно ли печатать на своём текстиле?',
          a: 'Да, можно. Привозите изделия — мы нанесём печать. Важно, чтобы ткань подходила для шелкографии.',
        },
        {
          q: 'Как происходит оплата?',
          a: 'Обычно предоплата или оплата при получении — по договорённости. Работаем с наличными и переводом.',
        },
        {
          q: 'Есть ли доставка по ПМР?',
          a: 'Да, доставляем по Тирасполю и другим городам ПМР. Условия и стоимость уточняем при заказе.',
        },
        {
          q: 'В каком формате нужен макет?',
          a: 'Лучше всего вектор: AI, PDF, EPS. Также принимаем PNG с прозрачным фоном. Подробности — в разделе «Макеты».',
        },
      ].map((item, i) => (
        <details
          key={i}
          className="group bg-white border border-slate-200 rounded-2xl overflow-hidden"
        >
          <summary className="flex items-center justify-between cursor-pointer px-5 py-4 font-medium text-slate-900 list-none">
            {item.q}
            <span className="text-violet-600 text-xl group-open:rotate-45 transition-transform">+</span>
          </summary>
          <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
            {item.a}
          </div>
        </details>
      ))}
    </div>
  </div>
</section>
    </div>
  )
}