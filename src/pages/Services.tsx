import { services } from '../data/services'
import ServiceCard from '../components/ServiceCard'

export default function Services() {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="max-w-2xl mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Услуги
          </h1>
          <p className="text-slate-500 leading-relaxed">
            Шелкография и брендирование. Цены указаны от тиража 50 шт. в рублях. 
            Точная стоимость рассчитывается в калькуляторе.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
      </div>
    </div>
  )
}