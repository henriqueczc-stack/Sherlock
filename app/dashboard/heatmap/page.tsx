import { createClient } from "@/lib/supabase-server";
import HeatmapClient from "@/components/HeatmapClient";

export const dynamic = 'force-dynamic';

export default async function HeatmapPage() {
  const supabase = await createClient();

  // Get total count first
  const { count } = await supabase
    .from('students')
    .select('*', { count: 'exact', head: true });

  console.log(`Heatmap: Total students in database: ${count}`);

  // Fetch all students with their data
  const { data: students, error } = await supabase
    .from('students')
    .select('*')
    .range(0, (count || 10000) - 1);

  if (error) {
    console.error('Error fetching students for heatmap:', error);
  }

  console.log(`Heatmap: Fetched ${students?.length || 0} students`);

  if (students && students.length > 0) {
    console.log(`Heatmap Sample - First student:`, {
      name: students[0].name,
      course: students[0].course,
      risk_score: students[0].risk_score,
      semester: students[0].semester,
    });
  }

  // Define monthly fees by course (realistic values for Brazilian universities)
  const courseMonthlyFees: { [key: string]: number } = {
    'Medicina': 8500,
    'Direito': 2500,
    'Engenharia de Software': 3200,
    'Engenharia Civil': 3000,
    'Engenharia': 3000,
    'Administração': 1800,
    'TI': 2800,
    'Saúde': 4500,
    'Design': 2200,
    'Economia': 2100,
  };

  // Transform data for heatmap
  const transformedStudents = (students || []).map(student => {
    // Get monthly fee based on course (default to R$ 2000 if course not found)
    const monthlyFee = courseMonthlyFees[student.course] || 2000;
    
    // Calculate financial impact based on risk and remaining semesters
    // Standard Brazilian course: 8-10 semesters, using 8 as average
    const remainingSemesters = Math.max(1, 8 - (student.semester || 1));
    
    // Financial impact = monthly fee × 6 months per semester × remaining semesters × risk factor
    // Risk factor: higher risk = more likely to lose this revenue
    const riskFactor = (student.risk_score || 0) / 10; // normalize to 0-1
    const potentialRevenue = monthlyFee * 6 * remainingSemesters;
    const impactoFinanceiro = potentialRevenue * riskFactor;

    return {
      id: student.id,
      nome: student.name,
      curso: student.course,
      riskScore: student.risk_score || 0,
      impactoFinanceiro: Math.round(impactoFinanceiro),
      mensalidade: monthlyFee,
      attendance: student.attendance || 0,
      grades: student.grades || 0,
      engagement: student.engagement || 0,
    };
  });

  // Log statistics about transformed data
  if (transformedStudents.length > 0) {
    const totalImpact = transformedStudents.reduce((sum, s) => sum + s.impactoFinanceiro, 0);
    const avgImpact = totalImpact / transformedStudents.length;
    const maxImpact = Math.max(...transformedStudents.map(s => s.impactoFinanceiro));
    const highRiskStudents = transformedStudents.filter(s => s.riskScore >= 7).length;
    
    console.log(`Heatmap Statistics:`, {
      totalStudents: transformedStudents.length,
      totalFinancialImpact: `R$ ${totalImpact.toLocaleString('pt-BR')}`,
      averageImpact: `R$ ${avgImpact.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}`,
      maxImpact: `R$ ${maxImpact.toLocaleString('pt-BR')}`,
      highRiskStudents: `${highRiskStudents} (${((highRiskStudents/transformedStudents.length)*100).toFixed(1)}%)`,
    });

    console.log(`Heatmap Sample - First transformed student:`, transformedStudents[0]);
  }

  return <HeatmapClient students={transformedStudents} />;
}
