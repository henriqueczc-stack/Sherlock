# ⚡ Deploy Rápido - 5 Minutos

## ✅ Pré-requisitos

- [x] Build local passou ✅
- [x] Conta no GitHub
- [x] Conta no Vercel
- [x] Variáveis de ambiente (.env.local)

---

## 🚀 3 Passos Simples

### 1️⃣ Push para GitHub (2 min)

```bash
# Adicionar todos os arquivos
git add .

# Commit
git commit -m "feat: deploy ready - Sherlock platform with AI"

# Se ainda não criou o repo no GitHub:
# 1. Vá em https://github.com/new
# 2. Nome: hustly-sherlock
# 3. Criar repositório
# 4. Copie a URL

# Conectar e enviar
git remote add origin https://github.com/SEU_USUARIO/hustly-sherlock.git
git branch -M main
git push -u origin main
```

### 2️⃣ Importar no Vercel (1 min)

1. **Acessar:** https://vercel.com/new
2. **Login** com GitHub
3. **Selecionar:** repositório `hustly-sherlock`
4. **Clicar:** "Import"

### 3️⃣ Configurar ENV (2 min)

**Adicionar 3 variáveis:**

```
1. NEXT_PUBLIC_SUPABASE_URL
   Valor: https://ccixagdtovvyitikewhw.supabase.co

2. NEXT_PUBLIC_SUPABASE_ANON_KEY
   Valor: sb_publishable_ijLiTN1-yF5z1Y_h4ESllw__rTjray2

3. GROQ_API_KEY
   Valor: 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
```

**Para cada variável:**
- Colar nome
- Colar valor
- Marcar: Production + Preview + Development
- Clicar "Add"

### 4️⃣ Deploy

**Clicar:** "Deploy"

**Aguardar:** 2-3 minutos

**Pronto!** 🎉

---

## 🎯 URL Final

Após deploy:
```
https://hustly-sherlock.vercel.app
ou
https://seu-projeto-xyz.vercel.app
```

---

## ✅ Verificar se Funcionou

### Página Inicial
```
https://seu-projeto.vercel.app
```
✓ Deve mostrar página de login

### Dashboard
```
https://seu-projeto.vercel.app/dashboard
```
✓ Deve mostrar dados do Supabase

### Kanban
```
https://seu-projeto.vercel.app/dashboard/actions
```
✓ Deve mostrar cards de alunos

### API
```
https://seu-projeto.vercel.app/api/test-supabase
```
✓ Deve retornar JSON com sucesso

---

## 🐛 Problemas Comuns

### "Build Failed"

**Ver logs:**
- Vercel Dashboard → Deployments → Ver build logs
- Procurar linha com erro vermelho
- Copiar erro e corrigir

**Erro comum:** Variável de ambiente faltando
**Solução:** Adicionar no Vercel → Settings → Environment Variables

### "Runtime Error"

**Problema:** App não abre
**Solução:** Ver Function logs no Vercel
**Comum:** Credenciais Supabase erradas

### "API não funciona"

**Problema:** /api/... retorna erro
**Solução:** 
1. Verificar Groq API key
2. Verificar Supabase connection
3. Ver logs no Vercel

---

## 🔄 Redeploy (Se Necessário)

### Se algo der errado:

```bash
# Fazer mudança no código
# Commit e push
git add .
git commit -m "fix: correção de deploy"
git push

# Vercel detecta automaticamente e redeploy
```

### Forçar Redeploy:

1. Vercel Dashboard
2. Deployments
3. Último deploy
4. "..." menu
5. "Redeploy"

---

## 📞 Suporte

### Logs do Vercel:
- **Build Logs:** Ver erros de compilação
- **Function Logs:** Ver erros de API
- **Real-time:** Monitorar requests

### Testar Local:
```bash
# Sempre teste localmente primeiro
npm run build
npm run start
```

---

## ✅ Checklist Final

Antes de fazer deploy:

- [ ] `npm run build` passa sem erros
- [ ] `.env.local` tem todas as variáveis
- [ ] `.gitignore` está correto
- [ ] Código commitado no GitHub
- [ ] Variáveis ENV prontas para copiar
- [ ] Conta Vercel criada

---

## 🎉 Sucesso!

Se tudo der certo, em **5 minutos** você terá:

✅ Aplicação online  
✅ URL pública  
✅ Deploy automático  
✅ HTTPS gratuito  
✅ CDN global  
✅ Logs em tempo real  

**Bom deploy! 🚀**

---

**Última Atualização:** 05/02/2026 18:20 BRT
