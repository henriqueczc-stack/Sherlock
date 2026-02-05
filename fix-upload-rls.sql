-- 🔧 Script para Corrigir Upload - Desabilitar RLS Temporariamente
-- Execute este script no Supabase SQL Editor

-- 1. Desabilitar RLS na tabela students
ALTER TABLE students DISABLE ROW LEVEL SECURITY;

-- 2. Verificar se a tabela existe e suas colunas
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'students'
ORDER BY ordinal_position;

-- 3. Testar inserção manual
INSERT INTO students (name, email, course, semester, risk_score, attendance, grades, engagement, financial_status)
VALUES ('Teste Upload', 'teste@upload.com', 'Teste', 1, 5.0, 80.0, 7.0, 60.0, 'Regular')
ON CONFLICT (email) DO UPDATE SET updated_at = NOW();

-- 4. Verificar se inseriu
SELECT * FROM students WHERE email = 'teste@upload.com';

-- 5. Deletar o teste
DELETE FROM students WHERE email = 'teste@upload.com';

-- ✅ Se tudo funcionou, o upload deve funcionar agora!
-- ⚠️ IMPORTANTE: Depois de testar, reabilite o RLS:
-- ALTER TABLE students ENABLE ROW LEVEL SECURITY;
