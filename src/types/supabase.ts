export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type UserRole = 'citizen' | 'hospital' | 'admin'
export type RecordType = 'birth' | 'death'
export type RecordStatus = 'pending' | 'approved' | 'rejected'

// Birth Record specific data
export interface BirthRecordData {
  child_name: string
  child_gender: 'male' | 'female' | 'other'
  date_of_birth: string
  place_of_birth: string
  father_aadhar: string
  father_name: string
  mother_aadhar: string
  mother_name: string
  hospital_receipt_number?: string
  hospital_receipt_url?: string | null
  weight_at_birth?: number
  birth_type?: 'normal' | 'cesarean' | 'other'
}

// Death Record specific data
export interface DeathRecordData {
  deceased_name: string
  deceased_aadhar: string
  date_of_death: string
  place_of_death: string
  cause_of_death: string
  time_of_death?: string
  relative_1_name: string
  relative_1_aadhar: string
  relative_1_relation: string
  relative_2_name: string
  relative_2_aadhar: string
  relative_2_relation: string
  hospital_receipt_number?: string
  hospital_receipt_url?: string | null
}

// Main Registration Record
export interface RegistrationRecord {
  id: string
  created_at: string
  updated_at: string
  type: RecordType
  status: RecordStatus
  
  // Reference to the person this record is for
  citizen_id: string | null
  citizen_aadhar: string
  
  // Hospital that created the record
  created_by: string
  hospital_id: string
  hospital_name: string
  
  // Admin who verified
  verified_by: string | null
  verified_at: string | null
  verification_notes: string | null
  
  // The actual data (stored as JSON)
  data: BirthRecordData | DeathRecordData
  
  // Blockchain hash for verification
  blockchain_hash: string | null
  certificate_url: string | null
}

// Status tracking timeline
export interface StatusTimeline {
  id: string
  record_id: string
  status: RecordStatus
  stage: 'hospital_submitted' | 'admin_review' | 'approved' | 'rejected'
  notes: string | null
  created_by: string
  created_at: string
}

// Notification system
export interface Notification {
  id: string
  user_id: string
  type: 'record_status_update' | 'record_approved' | 'record_rejected' | 'new_record'
  title: string
  message: string
  record_id: string | null
  is_read: boolean
  created_at: string
}

export interface Profile {
  id: string
  created_at: string
  updated_at: string
  email: string
  full_name: string
  role: UserRole
  phone: string | null
  address: string | null
  aadhar_number: string | null
  is_active: boolean
}

// Simplified Database interface for type checking
export interface Database {
  public: {
    Tables: {
      registration_records: {
        Row: RegistrationRecord
        Insert: Omit<RegistrationRecord, 'id' | 'created_at' | 'updated_at' | 'blockchain_hash' | 'certificate_url' | 'verified_by' | 'verified_at' | 'verification_notes'> & {
          id?: string
          created_at?: string
          updated_at?: string
        }
        Update: Partial<RegistrationRecord>
      }
      status_timeline: {
        Row: StatusTimeline
        Insert: Omit<StatusTimeline, 'id' | 'created_at'> & {
          id?: string
          created_at?: string
        }
        Update: Partial<StatusTimeline>
      }
      notifications: {
        Row: Notification
        Insert: Omit<Notification, 'id' | 'created_at' | 'is_read'> & {
          id?: string
          created_at?: string
          is_read?: boolean
        }
        Update: Partial<Notification>
      }
      profiles: {
        Row: Profile
        Insert: Profile
        Update: Partial<Profile>
      }
    }
  }
}
