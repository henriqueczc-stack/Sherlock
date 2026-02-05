import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// GET - Buscar perfil do usuário
export async function GET(request: NextRequest) {
  try {
    // Tentar obter usuário autenticado
    const authHeader = request.headers.get('authorization');
    let userId: string | null = null;

    if (authHeader) {
      const token = authHeader.replace('Bearer ', '');
      const { data: { user } } = await supabase.auth.getUser(token);
      userId = user?.id || null;
    }

    // Se não houver usuário autenticado, buscar o primeiro perfil (modo dev)
    if (!userId) {
      const { data: profiles, error } = await supabase
        .from('profiles')
        .select('*')
        .limit(1);

      if (error) {
        console.error('Erro ao buscar perfil (dev mode):', error);
        return NextResponse.json({
          name: 'Coord. Marcos',
          email: 'marcos@exemplo.com',
          institution: 'Faculdade Exemplo',
          email_notifications: true,
        }, { status: 200 });
      }

      if (profiles && profiles.length > 0) {
        return NextResponse.json(profiles[0], { status: 200 });
      }

      // Retornar dados padrão se não houver perfis
      return NextResponse.json({
        name: 'Coord. Marcos',
        email: 'marcos@exemplo.com',
        institution: 'Faculdade Exemplo',
        email_notifications: true,
      }, { status: 200 });
    }

    // Buscar perfil do usuário autenticado
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Erro ao buscar perfil:', error);
      return NextResponse.json(
        { error: 'Perfil não encontrado' },
        { status: 404 }
      );
    }

    return NextResponse.json(profile, { status: 200 });
  } catch (error) {
    console.error('Erro ao buscar perfil:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

// PUT - Atualizar perfil do usuário
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, institution, email_notifications } = body;

    // Tentar obter usuário autenticado
    const authHeader = request.headers.get('authorization');
    let userId: string | null = null;

    if (authHeader) {
      const token = authHeader.replace('Bearer ', '');
      const { data: { user } } = await supabase.auth.getUser(token);
      userId = user?.id || null;
    }

    // Se não houver usuário autenticado, buscar o primeiro perfil (modo dev)
    if (!userId) {
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id')
        .limit(1);

      if (profiles && profiles.length > 0) {
        userId = profiles[0].id;
      } else {
        // Criar um novo perfil em modo dev
        const tempId = '00000000-0000-0000-0000-000000000001';
        const { error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: tempId,
            name,
            email,
            institution,
            email_notifications,
          });

        if (insertError) {
          console.error('Erro ao criar perfil (dev mode):', insertError);
          return NextResponse.json(
            { error: 'Erro ao criar perfil' },
            { status: 500 }
          );
        }

        return NextResponse.json(
          { 
            message: 'Perfil criado com sucesso!',
            profile: { id: tempId, name, email, institution, email_notifications }
          },
          { status: 201 }
        );
      }
    }

    // Verificar se o perfil existe
    const { data: existingProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('id', userId)
      .single();

    if (!existingProfile) {
      // Criar perfil se não existir
      const { data: newProfile, error: insertError } = await supabase
        .from('profiles')
        .insert({
          id: userId,
          name,
          email,
          institution,
          email_notifications,
        })
        .select()
        .single();

      if (insertError) {
        console.error('Erro ao criar perfil:', insertError);
        return NextResponse.json(
          { error: 'Erro ao criar perfil' },
          { status: 500 }
        );
      }

      return NextResponse.json(
        { 
          message: 'Perfil criado com sucesso!',
          profile: newProfile
        },
        { status: 201 }
      );
    }

    // Atualizar perfil existente
    const { data: updatedProfile, error: updateError } = await supabase
      .from('profiles')
      .update({
        name,
        email,
        institution,
        email_notifications,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId)
      .select()
      .single();

    if (updateError) {
      console.error('Erro ao atualizar perfil:', updateError);
      return NextResponse.json(
        { error: 'Erro ao atualizar perfil' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { 
        message: 'Perfil atualizado com sucesso!',
        profile: updatedProfile
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erro ao atualizar perfil:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
