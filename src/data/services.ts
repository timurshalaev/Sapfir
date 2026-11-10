import type { Service } from '../types'

export const services: Service[] = [
  {
    id: 'tshirt',
    title: 'Печать на футболках',
    description: 'Шелкография 1–6 цветов, односторонние и двусторонние',
    priceFrom: 85,
    emoji: '👕',
    image: 'https://static.markformelle.ru/site/master/catalog/640354/desktop/card/7781150.webp',
  },
  {
    id: 'mug',
    title: 'Кружки и посуда',
    description: 'Керамика, термокружки, стеклянные бокалы',
    priceFrom: 65,
    emoji: '☕',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&h=400&fit=crop',
  },
  {
    id: 'hoodie',
    title: 'Худи и толстовки',
    description: 'Печать и вышивка на премиум-текстиле',
    priceFrom: 180,
    emoji: '🧥',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=400&fit=crop',
  },
  {
    id: 'bag',
    title: 'Пакеты и упаковка',
    description: 'Бумажные и тканевые пакеты с логотипом',
    priceFrom: 18,
    emoji: '🛍️',
    image: 'https://offset.moscow/media/pages/page-0419/iter10-page0419-01.webp',
  },
  {
    id: 'promo',
    title: 'Промо-продукция',
    description: 'Ручки, блокноты, флешки, брелоки',
    priceFrom: 25,
    emoji: '🎁',
    image: 'https://img.magnific.com/premium-photo/notebook-with-spiral-top-it_1109006-105688.jpg?semt=ais_hybrid&w=740&q=80',
  },
  {
    id: 'other',
    title: 'Другое',
    description: 'Любая продукция под брендирование',
    priceFrom: 40,
    emoji: '✨',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
  },
]