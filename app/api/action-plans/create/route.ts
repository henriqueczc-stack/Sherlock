import { createClient } from "@/lib/supabase-server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    
    // For development: use a mock user if no authentication
    let currentUserId = user?.id;
    
    if (!currentUserId) {
      console.warn('⚠️ Usuário não autenticado - usando modo desenvolvimento');
      // Use a temporary UUID for development
      currentUserId = '00000000-0000-0000-0000-000000000000';
      console.log('📝 Usando UUID temporário');
    }

    // Parse request body
    const body = await request.json();
    const {
      student_id,
      title,
      description,
      priority,
      category,
      due_date,
      scheduled_date,
      assigned_to,
      tags,
    } = body;

    // Validate required fields
    if (!student_id || !title) {
      return NextResponse.json({
        success: false,
        error: "student_id e title são obrigatórios",
      }, { status: 400 });
    }

    // Create action plan
    const { data: actionPlan, error: insertError } = await supabase
      .from('action_plans')
      .insert({
        student_id,
        title,
        description: description || null,
        status: 'todo',
        priority: priority || 'medium',
        category: category || null,
        created_by: currentUserId,
        assigned_to: assigned_to || null,
        due_date: due_date || null,
        scheduled_date: scheduled_date || null,
        tags: tags || [],
      })
      .select(`
        *,
        student:students(id, name, email, course, risk_score)
      `)
      .single();

    if (insertError) {
      return NextResponse.json({
        success: false,
        error: insertError.message,
      }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: "Plano de ação criado com sucesso",
      data: actionPlan,
    });

  } catch (error: any) {
    console.error('Error creating action plan:', error);
    return NextResponse.json({
      success: false,
      error: error.message,
    }, { status: 500 });
  }
}
