# IPTV 1 Tela

Site oficial do **IPTV 1 Tela** (`https://iptv1tela.site`) — Conexão individual dedicada em 4K com 35.000+ canais, filmes, séries e esportes a partir de R$35/mês.

## Stack
- TanStack Start + React 19 + TypeScript
- Tailwind CSS v4 (Warm Sand & Sage Minimalist Light Editorial)
- Nitro (`node-server` preset para Easypanel / Docker)

## Build de Produção
```powershell
$env:NITRO_PRESET='node-server'
npx vite build
```
