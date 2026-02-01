# 🚀 Como Abrir o SOIMA CRM

## Passo a Passo Simples

### 1. Abra o Terminal no Cursor
- `Ctrl + `` (acento grave) ou **Terminal → New Terminal**

### 2. Entre na pasta do projeto
```bash
cd ~/Desktop/SOIMA\ BR/soima-crm
```

### 3. Inicie o servidor
```bash
npm run dev
```

### 4. Aguarde aparecer no terminal
```
✓ Ready in Xs
- Local: http://localhost:3000
```

Se aparecer outra porta (3001 ou 3002), use essa porta.

### 5. Abra no navegador
- **No navegador externo:** http://localhost:3000
- **Dentro do Cursor:**
  1. `Cmd+Shift+P` (Mac) ou `Ctrl+Shift+P` (Windows)
  2. Digite: **Simple Browser: Show**
  3. URL: `http://localhost:3000`

### 6. Faça login
- **Email:** admin@soimabrasil.com.br
- **Senha:** soima123

---

## Se der erro "Port in use"

O servidor vai usar automaticamente 3001 ou 3002. **Use a porta que aparecer no terminal.**

Ou limpe as portas:
```bash
./reiniciar.sh
```

---

## Atalho Rápido

```bash
cd ~/Desktop/SOIMA\ BR/soima-crm && npm run dev
```

Copie e cole no terminal do Cursor e pressione Enter.
