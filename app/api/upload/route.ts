import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";
import Papa from "papaparse";

const VALID_HEADERS = ["matricula", "nome", "curso", "frequencia", "notas", "engajamento"];

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const text = await file.text();
    const supabase = await createClient();

    return new Promise<Response>((resolve) => {
      Papa.parse(text, {
        header: true,
        skipEmptyLines: true,
        complete: async (results) => {
          const { data } = results;

          let successCount = 0;
          let errorCount = 0;

          // Helper to find column by aliases
          const findCol = (row: any, aliases: string[]) => {
            // First try exact match (case-insensitive)
            for (const alias of aliases) {
              const exactMatch = Object.keys(row).find(k => 
                k.toLowerCase().trim() === alias.toLowerCase()
              );
              if (exactMatch && row[exactMatch]) {
                return row[exactMatch];
              }
            }
            
            // Then try normalized match
            const key = Object.keys(row).find(k => {
              const normalized = k.toLowerCase().trim()
                .replace(/_/g, '')
                .replace(/ç/g, 'c')
                .replace(/ã/g, 'a')
                .replace(/í/g, 'i')
                .replace(/ê/g, 'e');
              
              return aliases.some(alias => {
                const normalizedAlias = alias.toLowerCase()
                  .replace(/_/g, '')
                  .replace(/ç/g, 'c')
                  .replace(/ã/g, 'a')
                  .replace(/í/g, 'i')
                  .replace(/ê/g, 'e');
                return normalized === normalizedAlias;
              });
            });
            
            return key ? row[key] : null;
          };

          // Parse number with comma or dot as decimal separator
          const parseNumber = (value: string): number => {
            if (!value) return 0;
            const normalized = value.toString().replace(',', '.');
            return parseFloat(normalized) || 0;
          };

          // Aggregate data by student_id (for monthly data)
          const studentMap = new Map<string, any>();

          for (const row of (data as any[])) {
            console.log('Processing row:', row);
            
            // Map columns using flexible aliases
            const matricula = findCol(row, ["matricula", "id", "studentid", "student_id", "student"]);
            const nome = findCol(row, ["nome", "name", "studentname", "fullname"]);
            const curso = findCol(row, ["curso", "course", "major", "turma"]);
            const periodo = findCol(row, ["periodo", "period", "semester", "semestre"]) || "1";
            
            // Metrics
            const frequenciaRaw = findCol(row, ["frequencia", "presenca", "attendance", "presence", "presença"]) || "0";
            const notasRaw = findCol(row, ["notas", "nota", "grades", "grade", "score", "avg"]) || "0";
            const engajamentoRaw = findCol(row, ["engajamento", "engagement", "participacao"]) || "50";

            console.log('Mapped values:', { matricula, nome, curso, periodo });

            // Only matricula and curso are required now
            if (!matricula || !curso) {
              console.log('Missing required fields (matricula or curso), skipping row');
              errorCount++;
              continue;
            }

            // Generate nome from matricula if not provided
            const studentName = nome || `Aluno ${matricula}`;

            // Parse metrics (handle comma as decimal separator)
            const attendance = parseNumber(frequenciaRaw);
            const grades = parseNumber(notasRaw);
            const engagement = parseNumber(engajamentoRaw);

            // Aggregate by student_id
            if (!studentMap.has(matricula)) {
              studentMap.set(matricula, {
                matricula,
                name: studentName,
                curso,
                periodo,
                attendanceSum: 0,
                gradesSum: 0,
                engagementSum: 0,
                count: 0
              });
            }

            const student = studentMap.get(matricula)!;
            student.attendanceSum += attendance;
            student.gradesSum += grades;
            student.engagementSum += engagement;
            student.count++;
          }

          console.log(`Aggregated ${studentMap.size} unique students from ${data.length} rows`);

          // Calculate averages and create insert array
          const studentsToInsert = [];
          
          for (const [matricula, student] of studentMap) {
            const avgAttendance = student.attendanceSum / student.count;
            const avgGrades = student.gradesSum / student.count;
            const avgEngagement = student.engagementSum / student.count;

            // Calculate risk score
            let riskScore = 0;
            
            if (avgAttendance < 70) {
              riskScore += 40;
            } else if (avgAttendance < 85) {
              riskScore += 20;
            }
            
            if (avgGrades < 4) {
              riskScore += 40;
            } else if (avgGrades < 6) {
              riskScore += 20;
            }

            if (avgEngagement < 30) {
              riskScore += 20;
            } else if (avgEngagement < 50) {
              riskScore += 10;
            }

            // Cap score at 10
            riskScore = Math.min(riskScore / 10, 10);

            studentsToInsert.push({
              name: student.name,
              email: `${matricula}@example.com`,
              course: student.curso,
              semester: parseInt(student.periodo) || 1,
              risk_score: riskScore,
              attendance: avgAttendance,
              grades: avgGrades,
              engagement: avgEngagement,
              financial_status: 'Regular',
              created_at: new Date().toISOString(),
              updated_at: new Date().toISOString(),
            });

            successCount++;
          }

          console.log('Students to insert:', studentsToInsert.length);
          console.log('Success count:', successCount);
          console.log('Error count:', errorCount);


          try {
            // Insert all students at once
            if (studentsToInsert.length > 0) {
              console.log('Attempting to insert into Supabase...');
              console.log('First student:', JSON.stringify(studentsToInsert[0], null, 2));
              
              const { data: insertedData, error } = await supabase
                .from('students')
                .upsert(studentsToInsert, {
                  onConflict: 'email',
                  ignoreDuplicates: false
                });

              if (error) {
                console.error('Supabase insert error:', error);
                console.error('Error details:', JSON.stringify(error, null, 2));
                resolve(NextResponse.json({ 
                  success: false,
                  error: `Database error: ${error.message}`,
                  details: error,
                  count: 0
                }, { status: 500 }));
                return;
              }
              
              console.log('Insert successful!', insertedData);
            } else {
              console.log('No students to insert!');
            }

            resolve(NextResponse.json({
              success: true,
              message: "Dados importados com sucesso!",
              count: successCount,
              stats: { 
                total: data.length, 
                created: successCount, 
                failed: errorCount 
              }
            }));

          } catch (error) {
            console.error('Upload error:', error);
            resolve(NextResponse.json({ 
              success: false,
              error: "Database error during sync",
              details: error
            }, { status: 500 }));
          }
        },
        error: (error: any) => {
          resolve(NextResponse.json({ 
            error: "CSV Parse Error" 
          }, { status: 400 }));
        }
      });
    });

  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ 
      error: "Internal Server Error" 
    }, { status: 500 });
  }
}
