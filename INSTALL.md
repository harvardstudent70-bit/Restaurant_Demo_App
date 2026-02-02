# 🚀 Instalação Rápida - ZEN Pub

## Passo a Passo

### 1️⃣ Pré-requisitos
Você precisa ter o **Node.js** instalado (versão 18 ou superior).

Verifica se tem instalado:
```bash
node --version
npm --version
```

Se não tiver, baixa aqui: https://nodejs.org

---

### 2️⃣ Instalar as dependências

Abra o terminal na pasta do projeto e roda:

```bash
npm install
```

Vai demorar uns 2-3 minutos na primeira vez. É normal.

---

### 3️⃣ Rodar o projeto

Depois de instalar, roda:

```bash
npm run dev
```

Vai aparecer algo tipo:
```
  VITE v6.0.1  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://192.168.1.x:3000/
```

**Abre o navegador** em `http://localhost:3000`

---

### 4️⃣ Testar

- Clica em "Começar Pedido"
- Escolhe "Só eu" ou quantidade de pessoas
- Navega pelo menu
- Adiciona itens no carrinho
- Envia o pedido

**Dica**: No canto inferior esquerdo tem uns botões escondidos pra ver os painéis de Cozinha/Bar/Salão. Passa o mouse lá.

---

### 5️⃣ Build para produção

Quando quiser gerar os arquivos finais:

```bash
npm run build
```

Os arquivos vão pra pasta `dist/`. É essa pasta que você sobe no Netlify.

---

## 🔧 Problemas comuns

**Erro: "command not found: npm"**
→ Node.js não está instalado. Instala e tenta de novo.

**Erro: "Cannot find module..."**
→ Apaga a pasta `node_modules` e roda `npm install` de novo.

**Porta 3000 já está em uso**
→ Muda no `vite.config.ts` a linha `port: 3000` pra outro número (ex: 3001)

**Tela branca no navegador**
→ Abre o console (F12) e vê o erro. Geralmente é falta de dependência.

---

## 📦 Deploy no Netlify

### Opção 1: Drag and Drop
1. Roda `npm run build`
2. Vai em https://app.netlify.com
3. Arrasta a pasta `dist/` pra lá
4. Pronto! Vai gerar um link tipo `https://seu-site.netlify.app`

### Opção 2: Git
1. Sobe o projeto no GitHub
2. Conecta o repositório no Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Deploy automático sempre que der push

---

## ✅ Checklist

- [ ] Node.js instalado
- [ ] `npm install` rodado
- [ ] `npm run dev` funcionando
- [ ] Abrindo no navegador
- [ ] Consegue navegar e fazer pedidos
- [ ] Build funcionando (`npm run build`)

---

**Pronto! Qualquer coisa, dá uma olhada no README.md ou no CHANGELOG.md**

🍺🤘
