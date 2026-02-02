export enum Screen {
  WELCOME = 'WELCOME',
  PARTY_SIZE = 'PARTY_SIZE',
  PARTY_SIZE_SELECT = 'PARTY_SIZE_SELECT',
  GUEST_NAMES = 'GUEST_NAMES',
  MENU_CATEGORIES = 'MENU_CATEGORIES',
  MENU_ITEMS = 'MENU_ITEMS',
  CART = 'CART',
  SUCCESS = 'SUCCESS',
  ADMIN_KITCHEN = 'ADMIN_KITCHEN',
  ADMIN_BAR = 'ADMIN_BAR',
  ADMIN_FLOOR = 'ADMIN_FLOOR'
}

export interface Guest {
  id: string
  name: string
}

export enum Category {
  DRINKS = 'Bebidas',
  ENTREES = 'Petiscos',
  MAINS = 'Pratos Principais',
  DESSERTS = 'Sobremesas',
  BEERS = 'Cervejas'
}

export enum Station {
  KITCHEN = 'KITCHEN',
  BAR = 'BAR'
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: Category
  station: Station
  image: string
}

export interface CartItem {
  id: string
  menuItem: MenuItem
  guestId: string
}

export interface Order {
  id: string
  items: CartItem[]
  status: 'pending' | 'prepared' | 'delivered'
  timestamp: Date
  tableNumber: number
}

export interface ServiceCall {
  id: string
  tableNumber: number
  type: 'waiter' | 'manager'
  status: 'pending' | 'resolved'
  timestamp: Date
}
