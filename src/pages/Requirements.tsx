export default function Requirements() {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Требования к макетам
          </h1>
          <p className="text-slate-500 leading-relaxed">
            Чтобы печать получилась качественной, макет должен соответствовать этим правилам.
          </p>
        </div>

        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-900 mb-3">Форматы файлов</h2>
            <ul className="text-slate-600 space-y-1.5 text-sm leading-relaxed">
              <li>• AI, PDF, EPS (вектор — предпочтительно)</li>
              <li>• PNG с прозрачным фоном</li>
              <li>• PSD (слои сохранены)</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-900 mb-3">Разрешение</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Минимум 300 dpi в реальном размере печати. Для вектора разрешение не критично.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-900 mb-3">Цвета</h2>
            <ul className="text-slate-600 space-y-1.5 text-sm leading-relaxed">
              <li>• CMYK или Pantone</li>
              <li>• Не используйте RGB для печати</li>
              <li>• Указывайте точные цвета, если важна точность</li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-900 mb-3">Отступы</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Оставляйте 3–5 мм от края изделия. Макет должен быть в размере 1:1.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-900 mb-3">Что не принимаем</h2>
            <ul className="text-slate-600 space-y-1.5 text-sm leading-relaxed">
              <li>• Скриншоты с низким качеством</li>
              <li>• Фото из мессенджеров</li>
              <li>• Файлы Word / PowerPoint</li>
            </ul>
          </div>

          <div className="bg-violet-50 border border-violet-100 rounded-2xl p-6">
            <p className="text-sm text-slate-700 leading-relaxed">
              <span className="font-semibold text-violet-700">Нет макета?</span> Мы можем помочь 
              с адаптацией или разработкой за отдельную плату (от 350 лей).
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}