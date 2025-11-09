# Cacto AI UI — Setup Rápido

## Requisitos
- Node 18+
- NPM
- Backend em http://localhost:8000 (ajuste `.env.local`)

## Instalação
```bash
npm install
printf "NEXT_PUBLIC_API_URL=http://localhost:8000\n" > .env.local
npm run dev
```
Abra http://localhost:3000

## Produção
```bash
npm run build
npm start
```

## Dark Mode
- Toggle no topo da página (persistência em `localStorage`).
- Baseado em classe `.dark` (Tailwind `darkMode: 'class'`).

## Estrutura
- App Router (`/app/*`): landing, login, signup, dashboard, chat.
- Componentes: Botões, Cards, Sidebar e ícone animado CactoThinking.
- Auth: Zustand + axios com Bearer token automático.
