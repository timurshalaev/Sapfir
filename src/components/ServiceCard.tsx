import { Link } from 'react-router-dom'
import type { Service } from '../types'

type Props = {
  service: Service
}

export default function ServiceCard({ service }: Props) {
  return (
    <Link
      to="/calculator"
      className="group bg-white border border-slate-200 rounded-2xl overflow-hidden hover:border-violet-200 hover:shadow-md transition-all duration-300"
    >
      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-slate-900 mb-1.5 group-hover:text-violet-700 transition">
          {service.title}
        </h3>
        <p className="text-sm text-slate-500 mb-4 leading-relaxed line-clamp-2">
          {service.description}
        </p>
        <div className="text-sm font-semibold text-violet-600">
          от {service.priceFrom} руб. ПМР
        </div>
      </div>
    </Link>
  )
}