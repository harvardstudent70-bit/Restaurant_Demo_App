import React, { useState, useMemo } from 'react'
import { 
  Users, 
  ChevronRight, 
  Plus, 
  Bell, 
  Briefcase,
  Check, 
  ArrowLeft,
  LayoutList,
  Clock,
  History,
  X
} from 'lucide-react'
import { Screen, Guest, Category, MenuItem, CartItem, Order, Station, ServiceCall } from './types'
import { MENU_ITEMS, CATEGORY_ICONS } from './constants'
import { Button } from './components/Button'

// Header Component
const Header = ({ title, showBack, onBack }: { title?: string, showBack?: boolean, onBack?: () => void }) => (
  <header className="sticky top-0 z-40 bg-pub-bg/95 backdrop-blur-md px-6 py-4 flex items-center justify-between border-b border-pub-copper/20">
    {showBack ? (
      <button onClick={onBack} className="p-2 -ml-2 text-pub-cream hover:text-pub-copper transition-colors rounded-lg hover:bg-pub-surface">
        <ArrowLeft size={24} />
      </button>
    ) : <div className="w-10" />}
    
    {title ? (
      <h1 className="text-xl font-display tracking-wider text-pub-copper text-shadow">
        {title}
      </h1>
    ) : (
      <div className="text-3xl font-display tracking-widest text-pub-copper text-shadow">
        ZEN PUB
      </div>
    )}
    <div className="w-10" />
  </header>
)

// Floating Action Buttons
const FloatingActions = ({ onCallWaiter, onCallManager }: { onCallWaiter: () => void, onCallManager: () => void }) => (
  <div className="fixed bottom-24 right-4 z-50 flex flex-col gap-3">
    <button
      onClick={onCallManager}
      className="glass-effect text-pub-cream pl-4 pr-3 py-2.5 rounded-full shadow-lg hover:bg-pub-card transition-all active:scale-95 flex items-center gap-3 group"
    >
      <span className="text-[10px] font-bold uppercase tracking-wider opacity-80 group-hover:opacity-100">Gerente</span>
      <div className="w-9 h-9 rounded-full bg-pub-copper/20 group-hover:bg-pub-copper/30 transition-colors flex items-center justify-center">
        <Briefcase size={16} />
      </div>
    </button>
    
    <button
      onClick={onCallWaiter}
      className="bg-gradient-to-r from-pub-copper to-pub-brick text-white pl-4 pr-3 py-2.5 rounded-full shadow-xl shadow-pub-copper/30 hover:shadow-pub-copper/50 transition-all active:scale-95 flex items-center gap-3 group glow"
    >
      <span className="text-[10px] font-bold uppercase tracking-wider">Garçom</span>
      <div className="w-9 h-9 rounded-full bg-white/20 group-hover:bg-white/30 transition-colors flex items-center justify-center">
        <Bell size={16} />
      </div>
    </button>
  </div>
)

// Modal Component
const Modal = ({ isOpen, onClose, children }: { isOpen: boolean, onClose: () => void, children: React.ReactNode }) => {
  if (!isOpen) return null
  
  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-pub-surface w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl animate-slide-up border border-pub-copper/30">
        {children}
        <button onClick={onClose} className="mt-6 w-full py-3 text-pub-cream/60 hover:text-pub-cream text-sm font-semibold transition-colors">
          Cancelar
        </button>
      </div>
    </div>
  )
}

export default function App() {
  // State
  const [screen, setScreen] = useState<Screen>(Screen.WELCOME)
  const [guests, setGuests] = useState<Guest[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [activeCategory, setActiveCategory] = useState<Category | null>(null)
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false)
  const [orders, setOrders] = useState<Order[]>([])
  const [serviceCalls, setServiceCalls] = useState<ServiceCall[]>([])
  const [numGuests, setNumGuests] = useState<number>(2)
  const [tempGuestNames, setTempGuestNames] = useState<string[]>(['', '', '', ''])

  // Actions
  const handleStart = () => setScreen(Screen.PARTY_SIZE)

  const handleSolo = () => {
    setGuests([{ id: 'g1', name: 'Você' }])
    setScreen(Screen.MENU_CATEGORIES)
  }

  const handleGroupSize = (size: number) => {
    setNumGuests(size)
    setTempGuestNames(Array(size).fill(''))
    setScreen(Screen.GUEST_NAMES)
  }

  const handleConfirmGuests = () => {
    const newGuests = tempGuestNames.slice(0, numGuests).map((name, i) => ({
      id: `g${i + 1}`,
      name: name.trim() || `Pessoa ${i + 1}`
    }))
    setGuests(newGuests)
    setScreen(Screen.MENU_CATEGORIES)
  }

  const handleSelectCategory = (cat: Category) => {
    setActiveCategory(cat)
    setScreen(Screen.MENU_ITEMS)
  }

  const handleAddItemClick = (item: MenuItem) => {
    if (guests.length === 1) {
      addToCart(item, guests[0].id)
    } else {
      setSelectedItem(item)
      setIsAssignModalOpen(true)
    }
  }

  const addToCart = (item: MenuItem, guestId: string) => {
    const newItem: CartItem = {
      id: Math.random().toString(36).substr(2, 9),
      menuItem: item,
      guestId
    }
    setCart([...cart, newItem])
    setIsAssignModalOpen(false)
    setSelectedItem(null)
  }

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter(item => item.id !== itemId))
  }

  const handleSendOrder = () => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      tableNumber: 7,
      items: [...cart],
      status: 'pending',
      timestamp: new Date()
    }
    setOrders([newOrder, ...orders])
    setCart([])
    setScreen(Screen.SUCCESS)
  }

  const handleCall = (type: 'waiter' | 'manager') => {
    const call: ServiceCall = {
      id: Math.random().toString(),
      tableNumber: 7,
      type,
      status: 'pending',
      timestamp: new Date()
    }
    setServiceCalls([call, ...serviceCalls])
    alert(type === 'waiter' ? "Garçom chamado! Aguarde um momento." : "Gerente chamado! Em breve na sua mesa.")
  }

  // Computed
  const cartGroupedByGuest = useMemo(() => {
    const grouped: Record<string, CartItem[]> = {}
    guests.forEach(g => grouped[g.id] = [])
    cart.forEach(item => {
      if (grouped[item.guestId]) grouped[item.guestId].push(item)
    })
    return grouped
  }, [cart, guests])

  const cartTotal = cart.reduce((acc, item) => acc + item.menuItem.price, 0)
  
  const pastOrders = useMemo(() => {
    return orders.filter(o => o.tableNumber === 7).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
  }, [orders])

  // Renders
  const renderWelcome = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-b from-pub-bg via-pub-surface to-pub-bg relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-pub-copper blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full bg-pub-brick blur-3xl"></div>
      </div>
      
      <div className="z-10 text-center animate-fade-in">
        <div className="mb-8">
          <div className="text-7xl font-display tracking-[0.3em] mb-2 text-transparent bg-clip-text bg-gradient-to-r from-pub-copper via-pub-gold to-pub-copper text-shadow">
            ZEN
          </div>
          <div className="text-2xl font-display tracking-[0.2em] text-pub-cream/80">
            PUB
          </div>
        </div>
        
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-pub-copper to-transparent mx-auto mb-8 rounded-full"></div>
        
        <h2 className="text-xl text-pub-cream font-semibold mb-2">Bem-vindo!</h2>
        <p className="text-pub-cream/60 mb-12 max-w-sm mx-auto">
          Faça seu pedido direto do celular. Rápido, fácil e sem complicação.
        </p>
        
        <Button onClick={handleStart} fullWidth className="max-w-xs mx-auto text-lg py-4 shadow-2xl glow">
          Começar Pedido
        </Button>
        
        <p className="mt-8 text-xs text-pub-cream/40">
          🍺 Rock, comida e boa companhia
        </p>
      </div>
    </div>
  )

  const renderPartySize = () => (
    <div className="min-h-screen flex flex-col bg-pub-bg">
      <Header />
      <div className="flex-1 flex flex-col justify-center items-center gap-8 p-6 animate-slide-up">
        <div className="text-center mb-4">
          <h2 className="text-3xl font-display text-pub-copper mb-3">Mesa para quantos?</h2>
          <p className="text-pub-cream/60">Isso ajuda a dividir a conta depois</p>
        </div>
        
        <div className="flex flex-col w-full max-w-sm gap-4">
          <button 
            onClick={handleSolo}
            className="card-pub p-8 hover:scale-105 transition-all duration-300 active:scale-95 glow"
          >
            <div className="text-4xl mb-3">🙋</div>
            <div className="text-xl font-bold text-pub-cream mb-1">Só eu</div>
            <div className="text-sm text-pub-cream/60">Mesa individual</div>
          </button>
          
          <button 
            onClick={() => setScreen(Screen.PARTY_SIZE_SELECT)}
            className="card-pub p-8 hover:scale-105 transition-all duration-300 active:scale-95"
          >
            <Users className="mx-auto mb-3 text-pub-copper" size={40} />
            <div className="text-xl font-bold text-pub-cream mb-1">Estou acompanhado</div>
            <div className="text-sm text-pub-cream/60">Vamos dividir a conta</div>
          </button>
        </div>
      </div>
    </div>
  )

  const renderPartySizeSelect = () => (
    <div className="min-h-screen flex flex-col bg-pub-bg">
      <Header showBack onBack={() => setScreen(Screen.PARTY_SIZE)} />
      <div className="flex-1 flex flex-col justify-center items-center gap-8 p-6 animate-slide-up">
        <h2 className="text-3xl font-display text-center text-pub-copper">Quantas pessoas?</h2>
        <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
          {[2, 3, 4, 5, 6, 8].map(num => (
            <button
              key={num}
              onClick={() => handleGroupSize(num)}
              className="aspect-square rounded-2xl card-pub text-3xl font-display text-pub-copper hover:scale-110 hover:glow transition-all duration-300 active:scale-95 flex items-center justify-center"
            >
              {num}
            </button>
          ))}
        </div>
      </div>
    </div>
  )

  const renderGuestNames = () => (
    <div className="min-h-screen flex flex-col bg-pub-bg">
      <Header showBack onBack={() => setScreen(Screen.PARTY_SIZE)} />
      <div className="flex-1 max-w-md mx-auto w-full p-6 pt-8 animate-slide-up">
        <h2 className="text-3xl font-display mb-2 text-center text-pub-copper">Quem está na mesa?</h2>
        <p className="text-center text-pub-cream/60 mb-8 text-sm">Os pedidos serão organizados por pessoa</p>
        
        <div className="space-y-4 mb-8">
          {Array.from({ length: numGuests }).map((_, i) => (
            <div key={i} className="flex flex-col gap-2">
              <label className="text-xs text-pub-copper uppercase tracking-wider ml-1 font-bold">
                Pessoa {i + 1}
              </label>
              <input
                type="text"
                placeholder={i === 0 ? "Ex: João" : "Nome"}
                value={tempGuestNames[i]}
                onChange={(e) => {
                  const newNames = [...tempGuestNames]
                  newNames[i] = e.target.value
                  setTempGuestNames(newNames)
                }}
                className="w-full bg-pub-card text-pub-cream p-4 rounded-xl border-2 border-pub-copper/20 focus:border-pub-copper focus:outline-none transition-colors placeholder:text-pub-cream/30"
              />
            </div>
          ))}
        </div>
        
        <Button onClick={handleConfirmGuests} fullWidth className="text-lg">
          Ir para o Menu
        </Button>
      </div>
    </div>
  )

  const renderCategories = () => (
    <div className="min-h-screen bg-pub-bg pb-24">
      <Header />
      <div className="p-6">
        <h2 className="text-2xl font-display mb-6 text-pub-copper">O que vai querer?</h2>
        <div className="grid grid-cols-1 gap-4">
          {Object.values(Category).map((cat) => (
            <button
              key={cat}
              onClick={() => handleSelectCategory(cat)}
              className="card-pub p-6 flex items-center justify-between group hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl bg-pub-bg p-3 rounded-xl">{CATEGORY_ICONS[cat]}</span>
                <span className="text-xl font-bold text-pub-cream">{cat}</span>
              </div>
              <ChevronRight className="text-pub-copper group-hover:translate-x-1 transition-transform" size={24} />
            </button>
          ))}
        </div>
      </div>
      {renderFooterNav()}
    </div>
  )

  const renderItems = () => {
    const items = MENU_ITEMS.filter(item => item.category === activeCategory)
    return (
      <div className="min-h-screen bg-pub-bg pb-24">
        <Header title={activeCategory || ''} showBack onBack={() => setScreen(Screen.MENU_CATEGORIES)} />
        <div className="p-6 grid gap-6">
          {items.map(item => (
            <div key={item.id} className="card-pub p-4 flex gap-4 hover:scale-[1.02] transition-transform animate-fade-in">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-28 h-28 rounded-xl object-cover bg-pub-surface border border-pub-copper/20" 
              />
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-pub-cream text-lg">{item.name}</h3>
                  <p className="text-xs text-pub-cream/60 mt-1 line-clamp-2">{item.description}</p>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="font-bold text-xl text-pub-copper">R$ {item.price.toFixed(2)}</span>
                  <button 
                    onClick={() => handleAddItemClick(item)}
                    className="bg-gradient-to-r from-pub-copper to-pub-brick text-white px-5 py-2 rounded-lg text-sm font-bold hover:shadow-lg transition-all active:scale-95"
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {renderFooterNav()}
        
        <Modal isOpen={isAssignModalOpen} onClose={() => setIsAssignModalOpen(false)}>
          <h3 className="text-xl font-display text-center mb-6 text-pub-copper">Para quem é?</h3>
          <div className="grid grid-cols-2 gap-3">
            {guests.map(guest => (
              <button
                key={guest.id}
                onClick={() => selectedItem && addToCart(selectedItem, guest.id)}
                className="p-4 card-pub border-2 border-pub-copper/40 rounded-xl text-center hover:bg-pub-copper hover:text-white transition-all font-bold text-pub-cream"
              >
                {guest.name}
              </button>
            ))}
          </div>
        </Modal>
      </div>
    )
  }

  const renderCart = () => (
    <div className="min-h-screen bg-pub-bg flex flex-col">
      <Header title="Sua Comanda" showBack onBack={() => setScreen(Screen.MENU_CATEGORIES)} />
      
      <div className="flex-1 p-6 overflow-y-auto pb-32">
        {cart.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xs font-bold text-pub-copper uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-pub-copper animate-pulse"></span>
              Novo Pedido (Não enviado)
            </h3>
            
            <div className="space-y-6">
              {(Object.entries(cartGroupedByGuest) as [string, CartItem[]][]).map(([guestId, items]) => {
                if (items.length === 0) return null
                const guestName = guests.find(g => g.id === guestId)?.name
                return (
                  <div key={guestId} className="card-pub p-5 animate-fade-in border-2 border-pub-copper/40 glow">
                    <div className="flex items-center gap-3 mb-4 border-b border-pub-copper/20 pb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pub-copper to-pub-brick text-white flex items-center justify-center font-bold">
                        {guestName?.substring(0,2).toUpperCase()}
                      </div>
                      <span className="font-bold text-pub-cream">{guestName}</span>
                    </div>
                    
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between items-center text-sm group">
                          <div className="flex gap-3 items-center flex-1">
                            <span className="text-pub-copper font-bold">1x</span>
                            <span className="text-pub-cream">{item.menuItem.name}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-pub-cream/60">R$ {item.menuItem.price.toFixed(2)}</span>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="opacity-0 group-hover:opacity-100 text-pub-brick hover:text-red-500 transition-all p-1 rounded"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
            
            <div className="mt-6 card-pub p-5 border-2 border-pub-copper/40">
              <div className="flex justify-between items-center mb-4">
                <span className="text-pub-cream/60 font-semibold">Subtotal</span>
                <span className="text-3xl font-display text-pub-copper">R$ {cartTotal.toFixed(2)}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="secondary" onClick={() => setScreen(Screen.MENU_CATEGORIES)}>
                  Adicionar Mais
                </Button>
                <Button onClick={handleSendOrder}>
                  Enviar Pedido
                </Button>
              </div>
            </div>
          </div>
        )}

        {cart.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-pub-cream/40">
            <div className="card-pub p-6 rounded-full mb-4">
              <LayoutList size={48} />
            </div>
            <p className="text-lg mb-2">Carrinho vazio</p>
            <p className="text-sm mb-6">Adicione itens do menu</p>
            <Button variant="ghost" className="text-pub-copper hover:bg-pub-copper/10" onClick={() => setScreen(Screen.MENU_CATEGORIES)}>
              Voltar ao Menu
            </Button>
          </div>
        )}

        {pastOrders.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xs font-bold text-pub-cream/40 uppercase tracking-widest mb-4 flex items-center gap-2">
              <History size={14} />
              Histórico
            </h3>
            
            <div className="space-y-4">
              {pastOrders.map((order) => (
                <div key={order.id} className="bg-pub-surface/50 p-4 rounded-xl border border-pub-copper/10 opacity-70 hover:opacity-100 transition-opacity">
                  <div className="flex justify-between items-center mb-3 pb-2 border-b border-pub-copper/10">
                    <div className="flex items-center gap-2">
                      <Clock size={12} className="text-pub-cream/40" />
                      <span className="text-xs text-pub-cream/50 font-medium">{order.timestamp.toLocaleTimeString().slice(0,5)}</span>
                    </div>
                    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${
                      order.status === 'delivered' ? 'bg-green-900/30 text-green-400' : 'bg-yellow-900/30 text-yellow-400'
                    }`}>
                      {order.status === 'delivered' ? 'Entregue' : 'Preparando'}
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-3">
                    {(Object.entries(
                      order.items.reduce((acc, item) => {
                        const name = guests.find(g => g.id === item.guestId)?.name || 'Cliente'
                        if (!acc[name]) acc[name] = []
                        acc[name].push(item)
                        return acc
                      }, {} as Record<string, CartItem[]>)
                    ) as [string, CartItem[]][]).map(([guestName, items]) => (
                      <div key={guestName} className="text-sm">
                        <span className="font-bold text-pub-copper text-xs mr-2">{guestName}:</span>
                        <span className="text-pub-cream/60 text-xs">
                          {items.map(i => i.menuItem.name).join(', ')}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-2 border-t border-pub-copper/10 flex justify-end">
                    <span className="text-xs text-pub-cream/40 mr-2">Total</span>
                    <span className="text-sm font-bold text-pub-copper">
                      R$ {order.items.reduce((acc, i) => acc + i.menuItem.price, 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <FloatingActions onCallWaiter={() => handleCall('waiter')} onCallManager={() => handleCall('manager')} />
    </div>
  )

  const renderSuccess = () => (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-pub-bg text-center animate-fade-in">
      <div className="w-24 h-24 bg-gradient-to-br from-pub-copper to-pub-brick rounded-full flex items-center justify-center mb-6 text-white glow">
        <Check size={48} strokeWidth={3} />
      </div>
      
      <h2 className="text-3xl font-display mb-3 text-pub-copper">Pedido Recebido!</h2>
      <p className="text-pub-cream/60 mb-12 max-w-sm">
        Sua comanda foi enviada para a cozinha.<br/>
        Em breve estará na sua mesa. 🍺
      </p>
      
      <div className="w-full max-w-xs space-y-4">
        <Button fullWidth onClick={() => setScreen(Screen.MENU_CATEGORIES)}>
          Fazer Novo Pedido
        </Button>
        <button 
          onClick={() => setScreen(Screen.CART)}
          className="text-sm text-pub-copper underline hover:text-pub-gold transition-colors"
        >
          Ver histórico completo
        </button>
      </div>
      
      <FloatingActions onCallWaiter={() => handleCall('waiter')} onCallManager={() => handleCall('manager')} />
    </div>
  )

  const renderFooterNav = () => (
    <>
      <div className="fixed bottom-0 left-0 w-full glass-effect p-4 flex justify-between items-center z-40 px-6 border-t border-pub-copper/30">
        <div className="flex flex-col items-center">
          <span className="text-xs font-bold text-pub-copper uppercase tracking-wider">Mesa 07</span>
        </div>
        
        <button 
          onClick={() => setScreen(Screen.CART)}
          className="bg-gradient-to-r from-pub-copper to-pub-brick text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 active:scale-95 transition-transform font-bold glow"
        >
          <span>Comanda</span>
          {cart.length > 0 && (
            <span className="bg-pub-gold text-pub-bg text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
              {cart.length}
            </span>
          )}
        </button>
      </div>
      <FloatingActions onCallWaiter={() => handleCall('waiter')} onCallManager={() => handleCall('manager')} />
    </>
  )

  // Admin Panels
  const renderAdminDashboard = (station: Station | 'FLOOR') => {
    const filteredOrders = orders.filter(o => o.status !== 'delivered').map(order => {
      const stationItems = order.items.filter(item => 
        station === 'FLOOR' ? true : item.menuItem.station === station
      )
      return { ...order, items: stationItems }
    }).filter(o => o.items.length > 0)

    return (
      <div className="min-h-screen bg-slate-900 p-4">
        <div className="flex justify-between items-center mb-6 bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700">
          <h1 className="text-2xl font-display uppercase tracking-widest text-amber-400">
            {station === Station.KITCHEN ? '🔥 COZINHA' : station === Station.BAR ? '🍺 BAR' : '📋 SALÃO'}
          </h1>
          <button onClick={() => setScreen(Screen.WELCOME)} className="text-xs underline text-red-400 hover:text-red-300">Sair</button>
        </div>

        {station === 'FLOOR' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {serviceCalls.filter(c => c.status === 'pending').map(call => (
              <div key={call.id} className="bg-red-900/20 border-l-4 border-red-500 p-4 rounded shadow-lg flex justify-between items-center animate-pulse">
                <div>
                  <div className="font-bold text-xl text-red-200">MESA {call.tableNumber}</div>
                  <div className="text-sm text-red-300 uppercase">Chamou {call.type === 'waiter' ? 'Garçom' : 'Gerente'}</div>
                  <div className="text-xs text-slate-400 mt-1">{call.timestamp.toLocaleTimeString()}</div>
                </div>
                <button 
                  onClick={() => setServiceCalls(serviceCalls.map(c => c.id === call.id ? {...c, status: 'resolved'} : c))}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-bold text-sm transition-colors"
                >
                  Atender
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredOrders.map(order => (
            <div key={order.id} className="bg-slate-800 rounded-lg shadow-xl border border-slate-700 flex flex-col">
              <div className="bg-slate-700 p-3 border-b border-slate-600 flex justify-between items-center">
                <span className="font-bold text-lg text-amber-400">MESA {order.tableNumber}</span>
                <span className="text-xs text-slate-400">{order.timestamp.toLocaleTimeString().slice(0,5)}</span>
              </div>
              
              <div className="p-4 flex-1 space-y-3">
                {(Object.entries(
                  order.items.reduce((acc, item) => {
                    const name = guests.find(g => g.id === item.guestId)?.name || 'Cliente'
                    if (!acc[name]) acc[name] = []
                    acc[name].push(item)
                    return acc
                  }, {} as Record<string, CartItem[]>)
                ) as [string, CartItem[]][]).map(([guestName, items]) => (
                  <div key={guestName} className="border-b border-dashed border-slate-600 last:border-0 pb-2 last:pb-0">
                    <div className="font-bold text-sm mb-1 uppercase text-amber-300">{guestName}</div>
                    {items.map((item, idx) => (
                      <div key={idx} className="flex items-start text-sm pl-2 text-slate-300">
                        <span className="mr-2">•</span>
                        <span>{item.menuItem.name}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              
              <div className="p-3 border-t border-slate-700 bg-slate-750">
                <button 
                  onClick={() => setOrders(orders.map(o => o.id === order.id ? {...o, status: 'delivered'} : o))}
                  className="w-full bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded font-bold transition-colors"
                >
                  {station === 'FLOOR' ? 'ENTREGUE' : 'PRONTO'}
                </button>
              </div>
            </div>
          ))}
          
          {filteredOrders.length === 0 && (
            <div className="col-span-full text-center py-16 text-slate-500">
              <div className="text-6xl mb-4">✅</div>
              <p className="text-lg">Nenhum pedido pendente</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Router
  if (screen === Screen.PARTY_SIZE_SELECT) return renderPartySizeSelect()

  return (
    <div className="font-body antialiased text-pub-cream min-h-screen">
      {screen === Screen.WELCOME && renderWelcome()}
      {screen === Screen.PARTY_SIZE && renderPartySize()}
      {screen === Screen.GUEST_NAMES && renderGuestNames()}
      {screen === Screen.MENU_CATEGORIES && renderCategories()}
      {screen === Screen.MENU_ITEMS && renderItems()}
      {screen === Screen.CART && renderCart()}
      {screen === Screen.SUCCESS && renderSuccess()}
      {screen === Screen.ADMIN_KITCHEN && renderAdminDashboard(Station.KITCHEN)}
      {screen === Screen.ADMIN_BAR && renderAdminDashboard(Station.BAR)}
      {screen === Screen.ADMIN_FLOOR && renderAdminDashboard('FLOOR')}

      {/* Dev Switcher */}
      <div className="fixed bottom-1 left-1 z-[100] opacity-0 hover:opacity-100 transition-opacity">
        <div className="flex gap-1 bg-black/90 p-1 rounded backdrop-blur-sm">
          <button onClick={() => setScreen(Screen.WELCOME)} className="text-[9px] text-white px-2 py-1 hover:bg-white/10 rounded">App</button>
          <button onClick={() => setScreen(Screen.ADMIN_FLOOR)} className="text-[9px] text-white px-2 py-1 hover:bg-white/10 rounded">Salão</button>
          <button onClick={() => setScreen(Screen.ADMIN_KITCHEN)} className="text-[9px] text-white px-2 py-1 hover:bg-white/10 rounded">Cozinha</button>
          <button onClick={() => setScreen(Screen.ADMIN_BAR)} className="text-[9px] text-white px-2 py-1 hover:bg-white/10 rounded">Bar</button>
        </div>
      </div>
    </div>
  )
}
