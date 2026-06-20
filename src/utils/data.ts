import type { Category, CategoryId } from '@/types'

export const CATEGORIES: Category[] = [
  { id: 'entrada', name: 'Entradas',       color: '#5B53C4', bg: '#EEEDFE', accent: '#7F77DD' },
  { id: 'sopa',    name: 'Sopas',          color: '#A04B1E', bg: '#FAECE7', accent: '#B85C2A' },
  { id: 'plato',   name: 'Platos fuertes', color: '#1E5538', bg: '#E1F5EE', accent: '#2A6648' },
  { id: 'postre',  name: 'Postres',        color: '#A83A62', bg: '#FBEAF0', accent: '#C2567A' },
  { id: 'bebida',  name: 'Bebidas',        color: '#1E4D74', bg: '#E6F1FB', accent: '#2A5E8A' },
  { id: 'otro',    name: 'Otros',          color: '#5A4F43', bg: '#F1EFE8', accent: '#6B6057' },
]

export const CATEGORY_MAP = Object.fromEntries(
  CATEGORIES.map(c => [c.id, c])
) as Record<CategoryId, Category>

export const EXAMPLE_DISHES = [
  { name: 'Ceviche mixto',          cat: 'entrada' as CategoryId, price: 4500, desc: 'Camarón, pulpo y corvina marinados en limón con cebolla morada y culantro', imageUrl: '' },
  { name: 'Chifrijo',               cat: 'entrada' as CategoryId, price: 3800, desc: 'Frijoles negros, chicharrón crujiente, pico de gallo y arroz', imageUrl: '' },
  { name: 'Patacones con guacamole',cat: 'entrada' as CategoryId, price: 2800, desc: 'Plátano verde frito con guacamole fresco y salsa rosada', imageUrl: '' },
  { name: 'Sopa negra',             cat: 'sopa'    as CategoryId, price: 2500, desc: 'Frijoles negros con huevo pochado, cilantro y cebollín', imageUrl: '' },
  { name: 'Sopa de mondongo',       cat: 'sopa'    as CategoryId, price: 3200, desc: 'Mondongo tierno con papas, yuca y vegetales frescos', imageUrl: '' },
  { name: 'Casado de res',          cat: 'plato'   as CategoryId, price: 5200, desc: 'Arroz, frijoles, ensalada, plátano maduro y carne de res', imageUrl: '' },
  { name: 'Pollo al ajillo',        cat: 'plato'   as CategoryId, price: 5800, desc: 'Pechuga a la plancha con salsa de ajo, limón y hierbas finas', imageUrl: '' },
  { name: 'Tilapia a la plancha',   cat: 'plato'   as CategoryId, price: 6200, desc: 'Filete de tilapia con arroz con vegetales y ensalada fresca', imageUrl: '' },
  { name: 'Gallo pinto completo',   cat: 'plato'   as CategoryId, price: 3500, desc: 'Gallo pinto, huevos revueltos, natilla y queso blanco', imageUrl: '' },
  { name: 'Tres leches',            cat: 'postre'  as CategoryId, price: 2200, desc: 'Pastel casero empapado en tres tipos de leche con crema batida', imageUrl: '' },
  { name: 'Arroz con leche',        cat: 'postre'  as CategoryId, price: 1800, desc: 'Cremoso arroz con leche, canela y pasas al estilo casero', imageUrl: '' },
  { name: 'Flan de caramelo',       cat: 'postre'  as CategoryId, price: 2000, desc: 'Flan suave con salsa de caramelo dorado', imageUrl: '' },
  { name: 'Refresco de guanábana',  cat: 'bebida'  as CategoryId, price: 1200, desc: 'Natural con agua o leche, sin azúcar agregada', imageUrl: '' },
  { name: 'Horchata',               cat: 'bebida'  as CategoryId, price: 1200, desc: 'Bebida de arroz con canela, helada y refrescante', imageUrl: '' },
  { name: 'Fresco de cas',          cat: 'bebida'  as CategoryId, price: 1100, desc: 'Guayaba ácida típica costarricense, con agua o leche', imageUrl: '' },
  { name: 'Café chorreado',         cat: 'bebida'  as CategoryId, price:  900, desc: 'Café 100% costarricense pasado por chorreador tradicional', imageUrl: '' },
]
