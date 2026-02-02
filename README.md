# 🍺 ZEN Pub - Sistema de Pedidos Online

Sistema completo de pedidos para restaurantes/pubs com divisão automática de conta, interface para cozinha/bar e design moderno.

## 🎯 O que tem aqui

- **App do Cliente**: Pedidos direto do celular com divisão de conta
- **Painel Cozinha**: Visualização dos pedidos em tempo real
- **Painel Bar**: Separado para drinks e bebidas
- **Painel Salão**: Chamados de garçom e gerente
- **Design Responsivo**: Funciona em qualquer dispositivo

## 🚀 Como rodar localmente

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

O app vai abrir em `http://localhost:3000`

## 📦 Deploy no Netlify

1. Faça o build do projeto:
```bash
npm run build
```

2. A pasta `dist/` contém os arquivos prontos para deploy

3. No Netlify:
   - Arraste a pasta `dist/` para o dashboard
   - OU conecte o repositório Git
   - Build command: `npm run build`
   - Publish directory: `dist`

## 🎨 Personalização

### Cores do tema (tailwind.config.js)
```js
colors: {
  pub: {
    bg: '#1a1410',      // Fundo escuro
    copper: '#b87333',  // Cobre/dourado
    brick: '#cb4154',   // Vermelho tijolo
    // ... outras cores
  }
}
```

### Cardápio (src/constants.ts)
Edite o array `MENU_ITEMS` para adicionar/remover itens

### Número da mesa
Por padrão está fixo em Mesa 07. Para mudar, procure por `tableNumber: 7` no código.

## 🛠️ Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide Icons

## 📱 Features

- ✅ Split de conta por pessoa
- ✅ Carrinho em tempo real
- ✅ Histórico de pedidos
- ✅ Chamadas de garçom/gerente
- ✅ Interface administrativa
- ✅ 100% standalone (sem backend)
- ✅ Imagens do Unsplash
- ✅ Animações suaves

## 🔧 Estrutura de Pastas

```
zen-pub-app/
├── src/
│   ├── components/     # Componentes reutilizáveis
│   ├── App.tsx        # Componente principal
│   ├── main.tsx       # Entry point
│   ├── types.ts       # TypeScript types
│   ├── constants.ts   # Cardápio e dados
│   └── index.css      # Estilos globais
├── index.html
├── package.json
└── vite.config.ts
```

## 💡 Dicas

- Use o canto inferior esquerdo para alternar entre visões (App/Salão/Cozinha/Bar)
- Todas as imagens vêm do Unsplash - substitua por suas próprias fotos
- O estado é mantido em memória - refresh limpa tudo
- Para produção real, adicione um backend (Firebase, Supabase, etc)

## 📄 Licença

MIT - Use como quiser

---

Feito para o ZEN Pub 🤘🍺
