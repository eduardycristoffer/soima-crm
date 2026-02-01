#!/bin/bash

# Script de inicialização rápida do SOIMA CRM
# Usage: ./start.sh

set -e

echo "🚀 Iniciando SOIMA CRM..."
echo ""

# Verificar se o Docker está rodando
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker não está rodando. Por favor, inicie o Docker Desktop."
    exit 1
fi

echo "✅ Docker está rodando"
echo ""

# Iniciar containers
echo "📦 Iniciando containers..."
docker-compose up -d

echo "⏳ Aguardando PostgreSQL inicializar..."
sleep 5

# Verificar se o PostgreSQL está pronto
until docker-compose exec -T postgres pg_isready -U soima > /dev/null 2>&1; do
    echo "   Aguardando PostgreSQL..."
    sleep 2
done

echo "✅ PostgreSQL está pronto"
echo ""

# Verificar se já existem migrations
if [ ! -d "prisma/migrations" ]; then
    echo "🔧 Criando banco de dados e tabelas..."
    docker-compose exec -T app npx prisma migrate dev --name init
    
    echo "🌱 Populando banco com dados iniciais..."
    docker-compose exec -T app npx prisma db seed
else
    echo "✅ Banco de dados já existe"
    echo "   (Para resetar, delete a pasta prisma/migrations e rode o script novamente)"
fi

echo ""
echo "✅ SOIMA CRM iniciado com sucesso!"
echo ""
echo "📋 Informações importantes:"
echo "   - URL: http://localhost:3000"
echo "   - Admin: admin@soimabrasil.com.br / soima123"
echo "   - Operador: jose.luiz@soimabrasil.com.br / soima123"
echo ""
echo "📊 Comandos úteis:"
echo "   - Ver logs: docker-compose logs -f app"
echo "   - Parar: docker-compose down"
echo "   - Resetar: docker-compose down -v && ./start.sh"
echo ""
echo "🎉 Acesse: http://localhost:3000"
