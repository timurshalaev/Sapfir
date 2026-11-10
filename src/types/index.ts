export type Service = {
  id: string
  title: string
  description: string
  priceFrom: number
  emoji: string
  image: string
}

export type OrderStatus = 'received' | 'design' | 'printing' | 'ready' | 'done'