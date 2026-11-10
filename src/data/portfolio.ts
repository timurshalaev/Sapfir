export type PortfolioItem = {
  id: string
  title: string
  category: 'tshirt' | 'mug' | 'hoodie' | 'bag' | 'promo'
  image: string
  description: string
}

export const portfolio: PortfolioItem[] = [
  {
    id: '1',
    title: 'Футболки для мероприятия',
    category: 'tshirt',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=600&fit=crop',
    description: 'Шелкография 2 цвета, тираж 100 шт.',
  },
  {
    id: '2',
    title: 'Брендированные кружки',
    category: 'mug',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&h=600&fit=crop',
    description: 'Печать логотипа, тираж 50 шт.',
  },
  {
    id: '3',
    title: 'Худи с логотипом',
    category: 'hoodie',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=600&fit=crop',
    description: 'Печать на премиум-текстиле',
  },
  {
    id: '4',
    title: 'Пакеты с логотипом',
    category: 'bag',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&h=600&fit=crop',
    description: 'Бумажные пакеты для магазина',
  },
  {
    id: '5',
    title: 'Промо-продукция',
    category: 'promo',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc36b7d?w=800&h=600&fit=crop',
    description: 'Ручки и блокноты с брендом',
  },
  {
    id: '6',
    title: 'Корпоративные футболки',
    category: 'tshirt',
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=800&h=600&fit=crop',
    description: 'Одноцветная печать, тираж 200 шт.',
  },
]