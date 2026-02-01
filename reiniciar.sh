#!/bin/bash
# Script para reiniciar o SOIMA CRM de forma limpa

cd "$(dirname "$0")"

echo "🛑 Liberando portas 3000, 3001 e 3002..."
lsof -ti :3000 | xargs kill -9 2>/dev/null || true
lsof -ti :3001 | xargs kill -9 2>/dev/null || true
lsof -ti :3002 | xargs kill -9 2>/dev/null || true
sleep 2

echo "🧹 Limpando cache do Next.js..."
rm -rf .next

echo "🚀 Iniciando servidor..."
echo ""
echo "Aguarde 'Ready on http://localhost:3000' e acesse:"
echo "  → http://localhost:3000"
echo ""
echo "Login: admin@soimabrasil.com.br / soima123"
echo ""

npm run dev
