export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      students: {
        Row: {
          id: string
          name: string
          email: string
          course: string
          semester: number
          risk_score: number
          attendance: number | null
          grades: number | null
          engagement: number | null
          financial_status: string | null
          last_interaction: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          course: string
          semester: number
          risk_score: number
          attendance?: number | null
          grades?: number | null
          engagement?: number | null
          financial_status?: string | null
          last_interaction?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          course?: string
          semester?: number
          risk_score?: number
          attendance?: number | null
          grades?: number | null
          engagement?: number | null
          financial_status?: string | null
          last_interaction?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      actions: {
        Row: {
          id: string
          student_id: string | null
          title: string
          description: string | null
          status: string
          priority: string
          assigned_to: string | null
          due_date: string | null
          completed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          student_id?: string | null
          title: string
          description?: string | null
          status?: string
          priority?: string
          assigned_to?: string | null
          due_date?: string | null
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          student_id?: string | null
          title?: string
          description?: string | null
          status?: string
          priority?: string
          assigned_to?: string | null
          due_date?: string | null
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      interventions: {
        Row: {
          id: string
          name: string
          group_name: string
          responsible: string
          target_students: number
          attended_students: number
          total_cost: number
          realized_cost: number
          financial_impact: number
          status: string
          priority: string
          flag: string
          start_date: string
          end_date: string
          progress: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          group_name: string
          responsible: string
          target_students: number
          attended_students?: number
          total_cost: number
          realized_cost?: number
          financial_impact: number
          status?: string
          priority?: string
          flag?: string
          start_date: string
          end_date: string
          progress?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          group_name?: string
          responsible?: string
          target_students?: number
          attended_students?: number
          total_cost?: number
          realized_cost?: number
          financial_impact?: number
          status?: string
          priority?: string
          flag?: string
          start_date?: string
          end_date?: string
          progress?: number
          created_at?: string
          updated_at?: string
        }
      }
      funnel_data: {
        Row: {
          id: string
          intervention_id: string | null
          identified: number
          contacted: number
          in_service: number
          retained: number
          completed: number
          updated_at: string
        }
        Insert: {
          id?: string
          intervention_id?: string | null
          identified?: number
          contacted?: number
          in_service?: number
          retained?: number
          completed?: number
          updated_at?: string
        }
        Update: {
          id?: string
          intervention_id?: string | null
          identified?: number
          contacted?: number
          in_service?: number
          retained?: number
          completed?: number
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
