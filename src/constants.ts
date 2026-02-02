import { Category, MenuItem, Station } from './types'

export const MENU_ITEMS: MenuItem[] = [
  // Cervejas
  {
    id: 'b1',
    name: 'Heineken',
    description: 'Long neck 330ml - Clássica holandesa',
    price: 12,
    category: Category.BEERS,
    station: Station.BAR,
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&h=400&fit=crop'
  },
  {
    id: 'b2',
    name: 'Budweiser',
    description: 'Lata 350ml - Americana autêntica',
    price: 10,
    category: Category.BEERS,
    station: Station.BAR,
    image: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400&h=400&fit=crop'
  },
  {
    id: 'b3',
    name: 'Stella Artois',
    description: 'Long neck 330ml - Premium belga',
    price: 14,
    category: Category.BEERS,
    station: Station.BAR,
    image: 'https://images.unsplash.com/photo-1618885472179-5e474019f2a9?w=400&h=400&fit=crop'
  },
  
  // Drinks
  {
    id: 'd1',
    name: 'Caipirinha',
    description: 'Limão, cachaça e açúcar',
    price: 18,
    category: Category.DRINKS,
    station: Station.BAR,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=400&fit=crop'
  },
  {
    id: 'd2',
    name: 'Gin Tônica',
    description: 'Gin premium com tônica e limão',
    price: 22,
    category: Category.DRINKS,
    station: Station.BAR,
    image: 'https://images.unsplash.com/photo-1597290282695-edc43d0e7129?w=400&h=400&fit=crop'
  },
  {
    id: 'd3',
    name: 'Refrigerante',
    description: 'Coca, Guaraná ou Sprite 350ml',
    price: 8,
    category: Category.DRINKS,
    station: Station.BAR,
    image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=400&fit=crop'
  },
  
  // Petiscos
  {
    id: 'e1',
    name: 'Porção de Fritas',
    description: 'Batata frita crocante com maionese especial',
    price: 28,
    category: Category.ENTREES,
    station: Station.KITCHEN,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=400&fit=crop'
  },
  {
    id: 'e2',
    name: 'Calabresa Acebolada',
    description: 'Linguiça defumada com cebola caramelizada',
    price: 35,
    category: Category.ENTREES,
    station: Station.KITCHEN,
    image: 'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=400&h=400&fit=crop'
  },
  {
    id: 'e3',
    name: 'Tábua de Queijos',
    description: 'Mix de queijos com geleia e torradas',
    price: 42,
    category: Category.ENTREES,
    station: Station.KITCHEN,
    image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=400&h=400&fit=crop'
  },
  {
    id: 'e4',
    name: 'Chicken Wings',
    description: '8 unidades com molho barbecue',
    price: 38,
    category: Category.ENTREES,
    station: Station.KITCHEN,
    image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&h=400&fit=crop'
  },
  
  // Pratos Principais
  {
    id: 'm1',
    name: 'X-Burger Artesanal',
    description: '180g de blend bovino, queijo, bacon e cebola caramelizada',
    price: 45,
    category: Category.MAINS,
    station: Station.KITCHEN,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop'
  },
  {
    id: 'm2',
    name: 'Costela BBQ',
    description: 'Costela suína ao molho barbecue com fritas',
    price: 58,
    category: Category.MAINS,
    station: Station.KITCHEN,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=400&fit=crop'
  },
  {
    id: 'm3',
    name: 'Filé com Fritas',
    description: 'Filé mignon ao molho madeira + fritas',
    price: 68,
    category: Category.MAINS,
    station: Station.KITCHEN,
    image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=400&fit=crop'
  },
  
  // Sobremesas
  {
    id: 's1',
    name: 'Brownie com Sorvete',
    description: 'Brownie de chocolate quente com sorvete de creme',
    price: 22,
    category: Category.DESSERTS,
    station: Station.KITCHEN,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=400&fit=crop'
  },
  {
    id: 's2',
    name: 'Petit Gateau',
    description: 'Bolinho de chocolate com recheio cremoso',
    price: 24,
    category: Category.DESSERTS,
    station: Station.KITCHEN,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=400&fit=crop'
  }
]

export const CATEGORY_ICONS: Record<Category, string> = {
  [Category.BEERS]: '🍺',
  [Category.DRINKS]: '🍹',
  [Category.ENTREES]: '🍟',
  [Category.MAINS]: '🍔',
  [Category.DESSERTS]: '🍰',
}
