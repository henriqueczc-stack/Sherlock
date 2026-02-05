-- =====================================================
-- RECRIAR TABELA PROFILES SEM FOREIGN KEY
-- =====================================================

-- 1. Remover tabela antiga (se existir)
DROP TABLE IF EXISTS public.profiles CASCADE;

-- 2. Criar tabela nova SEM foreign key para auth.users
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT,
  email TEXT,
  institution TEXT,
  role TEXT DEFAULT 'coordinator',
  email_notifications BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Criar índice no email
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- 4. Habilitar RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 5. Política: permitir tudo em modo dev
DROP POLICY IF EXISTS "Dev mode: allow all" ON public.profiles;
CREATE POLICY "Dev mode: allow all"
  ON public.profiles
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- 6. Trigger para atualizar updated_at
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- 7. Verificar se funcionou
SELECT table_name, constraint_name, constraint_type 
FROM information_schema.table_constraints 
WHERE table_name = 'profiles';

-- Sucesso!
SELECT 'Tabela profiles recriada com sucesso!' as status;
