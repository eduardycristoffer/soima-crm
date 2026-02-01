#!/bin/bash
# Script para rodar SOIMA CRM em desenvolvimento local
# Requer: Docker (para PostgreSQL) ou PostgreSQL instalado localmente

set -e

cd "$(dirname "$0")"

echo "🚀 SOIMA CRM - Desenvolvimento Local"
echo ""

# 1. Parar servidor antigo na porta 3000
echo "🛑 Liberando porta 3000..."
lsof -ti :3000 | xargs kill -9 2>/dev/null || true
sleep 1

# 2. Limpar cache do Next.js
echo "🧹 Limpando cache..."
rm -rf .next

# 3. Iniciar PostgreSQL (Docker)
if command -v docker &> /dev/null && docker info > /dev/null 2>&1; then
    echo "🐳 Iniciando PostgreSQL..."
    (docker compose up -d postgres 2>/dev/null || docker-compose up -d postgres 2>/dev/null) || true
    echo "⏳ Aguardando PostgreSQL (15 segundos)..."
    sleep 15
else
    echo "⚠️  Docker não encontrado. Certifique-se que PostgreSQL está rodando em localhost:5432"
    echo "   Ou inicie o Docker Desktop e rode este script novamente."
fi

# 4. Gerar Prisma e rodar migrations
echo "📦 Configurando banco de dados..."
npx prisma generate 2>/dev/null || true
npx prisma db push 2>/dev/null || true
npx prisma db seed 2>/dev/null || true

echo ""
echo "✅ Pronto! Iniciando servidor..."
echo ""
echo "   Acesse: http://localhost:3000"
echo "   Login: admin@soimabrasil.com.br / soima123"
echo ""

npm run dev
