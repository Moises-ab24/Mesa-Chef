export const formatPrice = (price: number): string =>
  '₡' + price.toLocaleString('es-CR')

export const generateId = (): string =>
  Math.random().toString(36).slice(2) + Date.now().toString(36)
