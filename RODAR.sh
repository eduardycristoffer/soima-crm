#!/bin/bash
# Execute DENTRO da pasta soima-crm
# Uso: ./RODAR.sh (ou: bash RODAR.sh)

set -e
cd "$(dirname "$0")"

echo "📁 Diretório atual: $(pwd)"
echo ""

if [ ! -f "package.json" ]; then
    echo "❌ ERRO: package.json não encontrado!"
    echo "   Certifique-se de estar na pasta soima-crm"
    echo "   Execute: cd soima-crm"
    exit 1
fi

echo "✅ package.json encontrado"
echo ""

echo "📦 Criando tabelas no banco..."
npx prisma db push

echo ""
echo "🌱 Populando banco com dados iniciais..."
npx prisma db seed

echo ""
echo "🚀 Iniciando servidor..."
echo ""
echo "   Acesse: http://localhost:3000"
echo "   Login: admin@soimabrasil.com.br / soima123"
echo ""

npm run dev
