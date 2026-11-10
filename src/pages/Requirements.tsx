export default function Requirements() {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Требования к макетам
          </h1>
          <p className="text-slate-500 leading-relaxed">
            Подготовьте файл по этим правилам — так печать получится качественной, а правок будет меньше.
          </p>
        </div>

        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-900 mb-3">Форматы файлов</h2>
            <ul className="text-slate-600 space-y-1.5 text-sm leading-relaxed">
              <li>• AI, PDF, EPS (вектор — предпочтительно)</li>
              <li>• PNG с прозрачным фоном (высокое разрешение)</li>
              <li>• PSD (слои сохранены)</li>
              <li>• CorelDRAW (CDR) — принимаем</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-900 mb-3">Разрешение и размер</h2>
            <ul className="text-slate-600 space-y-1.5 text-sm leading-relaxed">
              <li>• Минимум 300 dpi в реальном размере печати</li>
              <li>• Макет в масштабе 1:1</li>
              <li>• Для вектора разрешение не критично</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-900 mb-3">Цвета</h2>
            <ul className="text-slate-600 space-y-1.5 text-sm leading-relaxed">
              <li>• CMYK или Pantone</li>
              <li>• Не используйте RGB для печати</li>
              <li>• Указывайте точные цвета, если важна точность совпадения</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-900 mb-3">Отступы и линии</h2>
            <ul className="text-slate-600 space-y-1.5 text-sm leading-relaxed">
              <li>• Отступ от края изделия 3–5 мм</li>
              <li>• Минимальная толщина линий — от 0.3–0.5 мм</li>
              <li>• Текст лучше перевести в кривые</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-900 mb-3">Чек-лист перед отправкой</h2>
            <ul className="text-slate-600 space-y-1.5 text-sm leading-relaxed">
              <li>□ Файл в векторе или 300 dpi</li>
              <li>□ Цвета CMYK / Pantone</li>
              <li>□ Текст в кривых</li>
              <li>□ Указан размер нанесения</li>
              <li>□ Есть отступы от края</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-900 mb-3">Что не принимаем</h2>
            <ul className="text-slate-600 space-y-1.5 text-sm leading-relaxed">
              <li>• Скриншоты и фото из мессенджеров</li>
              <li>• Файлы Word / PowerPoint / Excel</li>
              <li>• Картинки с сильным сжатием и пикселями</li>
            </ul>
          </div>

          <div className="bg-violet-50 border border-violet-100 rounded-2xl p-6">
            <p className="text-sm text-slate-700 leading-relaxed">
              <span className="font-semibold text-violet-700">Нет макета?</span> Поможем с адаптацией или разработкой. Стоимость — от 350 руб. ПМР.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}