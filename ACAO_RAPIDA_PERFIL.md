# ⚡ AÇÃO RÁPIDA: CONFIGURAR PERFIL DE USUÁRIO

## 🎯 O QUE VOCÊ PRECISA FAZER AGORA

### ✅ PASSO 1: EXECUTAR SQL NO SUPABASE (5 minutos)

**1.1. Abrir Supabase**
```
🌐 https://supabase.com/dashboard
→ Seu projeto
→ SQL Editor (menu lateral)
→ New Query
```

**1.2. Copiar e colar**
```
📁 Abra o arquivo: supabase_profiles_schema.sql
📋 Copie TODO o conteúdo
📝 Cole no SQL Editor do Supabase
▶️  Clique em RUN (ou Ctrl/Cmd + Enter)
```

**1.3. Confirmar sucesso**
```
✓ Deve aparecer: "Success. No rows returned"
```

---

### ✅ PASSO 2: TESTAR LOCALMENTE (2 minutos)

**2.1. Iniciar servidor**
```bash
npm run dev
```

**2.2. Acessar página de configurações**
```
🌐 http://localhost:3000/dashboard/settings
```

**2.3. Testar funcionalidade**
```
1. Veja os campos sendo carregados
2. Mude o nome para "Teste Nome"
3. Mude a instituição para "Teste Universidade"
4. Clique em "Salvar alterações"
5. Veja a mensagem: ✓ Salvo com sucesso!
6. Recarregue a página (F5)
7. Os dados devem estar salvos!
```

---

### ✅ PASSO 3: VERIFICAR NO BANCO (1 minuto)

**3.1. Abrir Table Editor**
```
🌐 Supabase Dashboard
→ Table Editor (menu lateral)
→ Tabela: profiles
```

**3.2. Ver dados salvos**
```
Você deve ver:
- ID
- Nome: "Teste Nome"
- Email: seu email
- Instituição: "Teste Universidade"
- created_at, updated_at
```

---

## 🚀 QUANDO ESTIVER FUNCIONANDO

**Me avise e eu faço o deploy:**
```
Você: "Está funcionando, pode subir para produção"

Eu faço:
✅ git add .
✅ git commit
✅ git push
✅ Vercel deploy automático
```

---

## ❓ SE ALGO DER ERRADO

### Erro 1: "permission denied for table profiles"
**Solução:** Execute o SQL novamente

### Erro 2: "Perfil não encontrado"
**Solução:** Crie um registro:
1. Supabase → Table Editor → profiles
2. Clique "Insert row"
3. Preencha: id (UUID), name, email
4. Save

### Erro 3: Página não carrega
**Solução:**
```bash
# Pare o servidor (Ctrl+C)
rm -rf .next
npm run dev
```

---

## 📊 RESUMO EXECUTIVO

| Item | Arquivo | Ação |
|------|---------|------|
| SQL | `supabase_profiles_schema.sql` | Execute no Supabase |
| API | `app/api/profile/route.ts` | Criado automaticamente |
| Página | `app/dashboard/settings/page.tsx` | Atualizado automaticamente |
| Docs | `PERFIL_USUARIO_SETUP.md` | Consulte se necessário |

---

## ⏱️ TEMPO TOTAL: ~8 MINUTOS

```
1. Executar SQL      → 5 min
2. Testar local      → 2 min
3. Verificar banco   → 1 min
```

---

## 🎯 CHECKLIST RÁPIDO

- [ ] Executei o SQL no Supabase
- [ ] Apareceu "Success. No rows returned"
- [ ] Servidor rodando (`npm run dev`)
- [ ] Acessei `/dashboard/settings`
- [ ] Mudei o nome
- [ ] Salvei
- [ ] Apareceu "Salvo com sucesso!"
- [ ] Recarreguei a página
- [ ] Dados persistiram
- [ ] **PRONTO PARA PRODUÇÃO!**

---

**Comece pelo PASSO 1 agora!** 🚀
