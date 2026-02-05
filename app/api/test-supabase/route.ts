import { createClient } from "@/lib/supabase-server";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const supabase = await createClient();

    // Test connection
    const { data: students, error, count } = await supabase
      .from('students')
      .select('*', { count: 'exact' })
      .range(0, 4); // Get first 5 students as sample

    if (error) {
      return NextResponse.json({
        success: false,
        error: error.message,
        details: error,
      }, { status: 500 });
    }

    // Get statistics
    const { data: statsData } = await supabase
      .from('students')
      .select('risk_score, course, semester');

    const avgRisk = (statsData || []).reduce((sum, s) => sum + (s.risk_score || 0), 0) / ((statsData || []).length || 1);
    const courses = [...new Set((statsData || []).map(s => s.course))];

    return NextResponse.json({
      success: true,
      connection: 'OK',
      totalStudents: count,
      sampleStudents: students,
      statistics: {
        averageRiskScore: avgRisk.toFixed(2),
        totalCourses: courses.length,
        courses: courses,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      error: error.message,
      stack: error.stack,
    }, { status: 500 });
  }
}
