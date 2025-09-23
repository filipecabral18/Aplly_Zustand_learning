# 📦 POC - Gerenciamento de Estado com Zustand

Este projeto é uma prova de conceito desenvolvida para demonstrar a diferença entre **prop drilling** (passagem de props de pai para filho) e o uso de **estado global com Zustand** em aplicações React.

A aplicação simula um pequeno **carrinho de compras**, mostrando como a complexidade aumenta com `useState`/`useEffect` e como o Zustand simplifica o gerenciamento de estado.

---

## 🚀 Tecnologias utilizadas

- [React](https://react.dev/) + [Vite](https://vitejs.dev/) ⚡
- [TypeScript](https://www.typescriptlang.org/)
- [TailwindCSS](https://tailwindcss.com/) 🎨
- [Shadcn UI](https://ui.shadcn.com/) 🧩
- [Zustand](https://github.com/pmndrs/zustand) 🐻

---

## 📂 Estrutura do projeto

```bash
src/
├── components/
│   ├── ui/
│   │   ├── Cart.tsx           # Lista de produtos adicionados ao carrinho
│   │   ├── CartModal.tsx      # Modal exibindo os itens do carrinho
│   │   ├── Header.tsx         # Cabeçalho com botão para abrir o carrinho
│   │   ├── Product.tsx        # Componente individual de produto
│   │   └── ProductList.tsx    # Lista de todos os produtos disponíveis
├── hooks/                      # Hooks customizados
├── lib/                        # Store do Zustand e configurações
├── App.tsx                     # Componente principal da aplicação
├── main.tsx                    # Ponto de entrada do React
└── index.css                   # Estilos globais
```

## 🛠️ Como rodar o projeto

### Clone o repositório:

```bash
git clone https://github.com/seu-usuario/poc-yt-zustand.git
cd poc-yt-zustand
```

### Instale as dependências com `npm`

```bash
npm install
```

### Mude para a branch que deseja explorar (opcional):

Para ver a versão com prop drilling:

```bash
git checkout main
```

Para ver a versão com Zustand:

```bash
git checkout refact/zustand
```

### Instale as dependências com `npm`

```bash
npm install
```

### Inicie o projeto:

```bash
npm run dev
```

### Acesse o navegado

http://localhost:5173
