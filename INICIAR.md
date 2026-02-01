# Como abrir o projeto SOIMA CRM

## Por que dá "Conexão recusada"?

O Next.js **muda de porta** quando 3000 está ocupada. Se aparecer **3001** ou **3002** no terminal, use essa URL no navegador.

---

## Passo a passo (no seu terminal)

1. **Abra o Terminal** (no Cursor: Terminal → New Terminal).

2. **Entre na pasta do projeto:**
   ```bash
   cd ~/Desktop/SOIMA\ BR/soima-crm
   ```

3. **Libere as portas e inicie o servidor:**
   ```bash
   ./reiniciar.sh
   ```
   Ou manualmente:
   ```bash
   lsof -ti :3000 | xargs kill -9 2>/dev/null
   lsof -ti :3001 | xargs kill -9 2>/dev/null
   lsof -ti :3002 | xargs kill -9 2>/dev/null
   npm run dev
   ```

4. **Espere** aparecer no terminal algo como:
   ```
   ✓ Ready in Xs
   - Local: http://localhost:3000
   ```
   Se aparecer **3001** ou **3002**, use essa porta.

5. **Abra no navegador** exatamente a URL que apareceu:
   - `http://localhost:3000` ou
   - `http://localhost:3001` ou
   - `http://localhost:3002`

6. **Login:** admin@soimabrasil.com.br / soima123

---

## Resumo

| Problema | Solução |
|----------|--------|
| Conexão recusada em 3000 | Outro processo está na 3000; use a porta que o Next.js mostrar (3001 ou 3002) |
| Quer sempre usar 3000 | Rode `./reiniciar.sh` (ele libera 3000, 3001 e 3002 antes de subir o servidor) |
