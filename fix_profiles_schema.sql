-- =====================================================
-- FIX: REMOVER CONSTRAINT DE FK PARA MODO DEV
-- =====================================================
-- Isso permite criar perfis sem precisar de usuário autenticado

-- 1. Remover a constraint de foreign key
ALTER TABLE public.profiles 
  DROP CONSTRAINT IF EXISTS profiles_id_fkey;

-- 2. Tornar o ID apenas UUID sem referência obrigatória
-- (O campo já existe, apenas removemos a constraint)

-- 3. Verificar se funcionou
SELECT constraint_name, constraint_type 
FROM information_schema.table_constraints 
WHERE table_name = 'profiles';

-- =====================================================
-- NOTA PARA PRODUÇÃO
-- =====================================================
-- Quando configurar autenticação completa, você pode recriar a constraint:
-- ALTER TABLE public.profiles 
--   ADD CONSTRAINT profiles_id_fkey 
--   FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;
