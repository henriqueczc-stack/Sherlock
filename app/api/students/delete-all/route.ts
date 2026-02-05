import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase-server';

export async function DELETE() {
  try {
    const supabase = await createClient();
    
    // Delete all students from database
    const { error, count } = await supabase
      .from('students')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all

    if (error) {
      console.error('Error deleting students:', error);
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }
    
    return NextResponse.json({ 
      success: true, 
      message: `${count || 0} alunos foram removidos do banco de dados.`,
      count: count || 0
    });
  } catch (error: any) {
    console.error('Error deleting students:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao remover alunos do banco de dados.' },
      { status: 500 }
    );
  }
}
