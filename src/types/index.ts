export type UserRole = "hospital" | "admin" | "registrar";

export type RecordType = "birth" | "death";
export type RecordStatus = "pending" | "approved" | "rejected";

export interface BirthRecordData {
  child_name: string;
  child_gender: "male" | "female" | "other";
  date_of_birth: string;
  place_of_birth: string;
  father_aadhar: string;
  father_name: string;
  mother_aadhar: string;
  mother_name: string;
  hospital_receipt_number: string;
  parent_aadhar: string;
  city?: string;
}

export interface DeathRecordData {
  deceased_name: string;
  deceased_gender: "male" | "female" | "other";
  date_of_death: string;
  place_of_death: string;
  cause_of_death: string;
  relative_1_aadhar: string;
  relative_1_name: string;
  relative_1_relation: string;
  relative_2_aadhar: string;
  relative_2_name: string;
  relative_2_relation: string;
  hospital_receipt_number: string;
  parent_aadhar: string;
  city?: string;
}

export interface RegistrationRecord {
  id: string;
  created_at: string;
  updated_at: string;
  type: RecordType;
  name: string;
  aadhar: string;
  parent_aadhar: string;
  details: BirthRecordData | DeathRecordData;
  status: RecordStatus;
  hospital_id: string;
  hospital_name: string;
  unique_id?: string;
  hash?: string;
  approved_by?: string;
  approved_at?: string;
  city?: string;
  rejection_reason?: string;
}

export interface StatusTimeline {
  id: string;
  created_at: string;
  record_id: string;
  stage: "submitted" | "review" | "approved" | "rejected";
  notes?: string;
}

export interface Session {
  role: UserRole;
  hospitalName?: string;
  hospitalId?: string;
}

export interface BirthFormData extends BirthRecordData {}
export interface DeathFormData extends DeathRecordData {}

export interface CertificateVerification {
  isValid: boolean;
  record?: RegistrationRecord;
}

export interface DownloadOTP {
  uniqueId: string;
  otp: string;
  expiresAt: number;
}

export interface DashboardStats {
  total: number;
  approved: number;
  pending: number;
  rejected: number;
}

export interface Profile {
  id: string;
  created_at: string;
  updated_at: string;
  email: string;
  full_name: string;
  role: "citizen" | "hospital" | "admin";
  phone: string | null;
  address: string | null;
  is_active: boolean;
  aadhar_number?: string;
}

export interface Notification {
  id: string;
  created_at: string;
  user_id: string;
  record_id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Profile;
        Update: Partial<Profile>;
      };
      registration_records: {
        Row: RegistrationRecord;
        Insert: Omit<RegistrationRecord, "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<RegistrationRecord>;
      };
      status_timeline: {
        Row: StatusTimeline;
        Insert: Omit<StatusTimeline, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<StatusTimeline>;
      };
      notifications: {
        Row: Notification;
        Insert: Omit<Notification, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Notification>;
      };
    };
  };
}
