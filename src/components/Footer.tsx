import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SP</span>
              </div>
              <span className="font-semibold text-white">SilkPrint</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              Шелкография и брендирование продукции в Тирасполе.  
              Корпоративная печать с прозрачными ценами и отслеживанием заказов.
            </p>
          </div>

          <div>
            <div className="text-white font-medium mb-4 text-sm">Навигация</div>
            <div className="space-y-2.5 text-sm">
              <Link to="/services" className="block hover:text-white transition">Услуги</Link>
              <Link to="/calculator" className="block hover:text-white transition">Калькулятор</Link>
              <Link to="/requirements" className="block hover:text-white transition">Макеты</Link>
              <Link to="/status" className="block hover:text-white transition">Статус заказа</Link>
            </div>
          </div>

          <div>
            <div className="text-white font-medium mb-4 text-sm">Контакты</div>
            <div className="space-y-2.5 text-sm">
              <p>Тирасполь, ПМР</p>
              <p>+373 777 44217</p>
              <p>info@silkprint.md</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Sapfir print studio. Все права защищены.</p>
          <p>Цены указаны в приднестровских рублях</p>
        </div>
      </div>
    </footer>
  )
}