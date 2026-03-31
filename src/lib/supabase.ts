// lib/supabase.ts
// JeevanChain Database Operations - No Auth

import { createClient } from "@supabase/supabase-js";
import type {
  RegistrationRecord,
  StatusTimeline,
  DashboardStats,
  BirthRecordData,
  DeathRecordData,
  DownloadOTP,
} from "../types";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

const hasCredentials =
  supabaseUrl &&
  supabaseAnonKey &&
  !supabaseUrl.includes("placeholder") &&
  supabaseUrl !== "https://your-project-id.supabase.co";

export const supabase = hasCredentials
  ? createClient(supabaseUrl, supabaseAnonKey)
  : createClient("https://placeholder.supabase.co", "placeholder");

export const isDemoMode = !hasCredentials;

// Demo data storage (in-memory for demo mode)
let demoRecords: RegistrationRecord[] = [];
let demoTimeline: StatusTimeline[] = [];
let demoOTPs: DownloadOTP[] = [];

// Initialize demo records
const initializeDemoRecords = () => {
  if (demoRecords.length > 0) return; // Already initialized

  demoRecords = [
    // ============= NEW DELHI RECORDS =============
    // Approved records
    {
      id: "rec-001",
      created_at: new Date(2024, 0, 15).toISOString(),
      updated_at: new Date(2024, 1, 5).toISOString(),
      type: "birth",
      name: "Arjun Kumar Singh",
      aadhar: "543210987654",
      parent_aadhar: "123456789012",
      hospital_id: "hosp-1",
      hospital_name: "Apollo Hospitals Delhi",
      city: "New Delhi",
      status: "approved",
      details: {
        child_name: "Arjun Kumar Singh",
        child_gender: "male",
        date_of_birth: "2024-01-15",
        place_of_birth: "New Delhi",
        father_aadhar: "123456789012",
        father_name: "Rajesh Singh",
        mother_aadhar: "234567890123",
        mother_name: "Priya Singh",
        hospital_receipt_number: "APL-2024-001",
        parent_aadhar: "123456789012",
        city: "New Delhi",
      } as BirthRecordData,
      unique_id: "ARJ-123456789012-2024JAN-5K7A",
      hash: "A8F3E2D1C9B4E7F6",
      approved_by: "Registrar",
      approved_at: new Date(2024, 1, 5).toISOString(),
    },
    {
      id: "rec-003",
      created_at: new Date(2024, 2, 5).toISOString(),
      updated_at: new Date(2024, 3, 1).toISOString(),
      type: "death",
      name: "Ramesh Patel",
      aadhar: "765432109876",
      parent_aadhar: "567890123456",
      hospital_id: "hosp-1",
      hospital_name: "Apollo Hospitals Delhi",
      city: "New Delhi",
      status: "approved",
      details: {
        deceased_name: "Ramesh Patel",
        deceased_gender: "male",
        date_of_death: "2024-03-05",
        place_of_death: "New Delhi",
        cause_of_death: "Natural Causes",
        relative_1_aadhar: "567890123456",
        relative_1_name: "Suresh Patel",
        relative_1_relation: "Son",
        relative_2_aadhar: "678901234567",
        relative_2_name: "Neha Patel",
        relative_2_relation: "Daughter",
        hospital_receipt_number: "APL-2024-D015",
        parent_aadhar: "567890123456",
        city: "New Delhi",
      } as DeathRecordData,
      unique_id: "RAM-765432109876-2024MAR-8P2Q",
      hash: "C6D4E8F1A3B7C9E2",
      approved_by: "Registrar",
      approved_at: new Date(2024, 3, 1).toISOString(),
    },
    // Pending records
    {
      id: "rec-007",
      created_at: new Date(2024, 2, 28).toISOString(),
      updated_at: new Date(2024, 2, 28).toISOString(),
      type: "birth",
      name: "Rohan Mishra",
      aadhar: "334455667788",
      parent_aadhar: "445566778899",
      hospital_id: "hosp-1",
      hospital_name: "Apollo Hospitals Delhi",
      city: "New Delhi",
      status: "pending",
      details: {
        child_name: "Rohan Mishra",
        child_gender: "male",
        date_of_birth: "2024-03-28",
        place_of_birth: "New Delhi",
        father_aadhar: "445566778899",
        father_name: "Rahul Mishra",
        mother_aadhar: "556677889900",
        mother_name: "Avni Mishra",
        hospital_receipt_number: "APL-2024-056",
        parent_aadhar: "445566778899",
        city: "New Delhi",
      } as BirthRecordData,
      hospital_name: "Apollo Hospitals Delhi",
    },
    {
      id: "rec-010",
      created_at: new Date(2024, 3, 25).toISOString(),
      updated_at: new Date(2024, 3, 25).toISOString(),
      type: "birth",
      name: "Ravi Patel",
      aadhar: "667788990011",
      parent_aadhar: "778899001122",
      hospital_id: "hosp-1",
      hospital_name: "Apollo Hospitals Delhi",
      city: "New Delhi",
      status: "pending",
      details: {
        child_name: "Ravi Patel",
        child_gender: "male",
        date_of_birth: "2024-04-25",
        place_of_birth: "New Delhi",
        father_aadhar: "778899001122",
        father_name: "Harsh Patel",
        mother_aadhar: "889900112233",
        mother_name: "Disha Patel",
        hospital_receipt_number: "APL-2024-073",
        parent_aadhar: "778899001122",
        city: "New Delhi",
      } as BirthRecordData,
      hospital_name: "Apollo Hospitals Delhi",
    },
    // Rejected records
    {
      id: "rec-051",
      created_at: new Date(2024, 0, 30).toISOString(),
      updated_at: new Date(2024, 1, 20).toISOString(),
      type: "death",
      name: "Kiran Verma",
      aadhar: "445566780001",
      parent_aadhar: "556677880002",
      hospital_id: "hosp-1",
      hospital_name: "Apollo Hospitals Delhi",
      city: "New Delhi",
      status: "rejected",
      details: {
        deceased_name: "Kiran Verma",
        deceased_gender: "male",
        date_of_death: "2024-01-30",
        place_of_death: "New Delhi",
        cause_of_death: "Natural Causes",
        relative_1_aadhar: "556677880002",
        relative_1_name: "Suresh Verma",
        relative_1_relation: "Son",
        relative_2_aadhar: "667788880003",
        relative_2_name: "Rekha Verma",
        relative_2_relation: "Daughter",
        hospital_receipt_number: "APL-2024-D120",
        parent_aadhar: "556677880002",
        city: "New Delhi",
      } as DeathRecordData,
      hospital_name: "Apollo Hospitals Delhi",
      approved_by: "Registrar",
      approved_at: new Date(2024, 1, 20).toISOString(),
      rejection_reason:
        "Missing required relative documentation. Please resubmit with valid proof.",
    },

    // ============= MUMBAI RECORDS =============
    // Approved records
    {
      id: "rec-002",
      created_at: new Date(2024, 1, 20).toISOString(),
      updated_at: new Date(2024, 2, 10).toISOString(),
      type: "birth",
      name: "Meera Sharma",
      aadhar: "654321098765",
      parent_aadhar: "345678901234",
      hospital_id: "hosp-2",
      hospital_name: "Max Healthcare Mumbai",
      city: "Mumbai",
      status: "approved",
      details: {
        child_name: "Meera Sharma",
        child_gender: "female",
        date_of_birth: "2024-02-20",
        place_of_birth: "Mumbai",
        father_aadhar: "345678901234",
        father_name: "Vikram Sharma",
        mother_aadhar: "456789012345",
        mother_name: "Anjali Sharma",
        hospital_receipt_number: "MAX-2024-042",
        parent_aadhar: "345678901234",
        city: "Mumbai",
      } as BirthRecordData,
      unique_id: "MER-654321098765-2024FEB-3L9M",
      hash: "B7E2F1A9D4C3B8E5",
      approved_by: "Registrar",
      approved_at: new Date(2024, 2, 10).toISOString(),
    },
    // Pending records
    {
      id: "rec-005",
      created_at: new Date(2024, 3, 10).toISOString(),
      updated_at: new Date(2024, 3, 10).toISOString(),
      type: "birth",
      name: "Nikhil Gupta",
      aadhar: "987654321098",
      parent_aadhar: "901234567890",
      hospital_id: "hosp-2",
      hospital_name: "Max Healthcare Mumbai",
      city: "Mumbai",
      status: "pending",
      details: {
        child_name: "Nikhil Gupta",
        child_gender: "male",
        date_of_birth: "2024-04-10",
        place_of_birth: "Mumbai",
        father_aadhar: "901234567890",
        father_name: "Rajiv Gupta",
        mother_aadhar: "012345678901",
        mother_name: "Sneha Gupta",
        hospital_receipt_number: "MAX-2024-067",
        parent_aadhar: "901234567890",
        city: "Mumbai",
      } as BirthRecordData,
      hospital_name: "Max Healthcare Mumbai",
    },
    {
      id: "rec-011",
      created_at: new Date(2024, 2, 5).toISOString(),
      updated_at: new Date(2024, 2, 5).toISOString(),
      type: "birth",
      name: "Zara Khan",
      aadhar: "778899001122",
      parent_aadhar: "889900112233",
      hospital_id: "hosp-2",
      hospital_name: "Max Healthcare Mumbai",
      city: "Mumbai",
      status: "pending",
      details: {
        child_name: "Zara Khan",
        child_gender: "female",
        date_of_birth: "2024-03-05",
        place_of_birth: "Mumbai",
        father_aadhar: "889900112233",
        father_name: "Amir Khan",
        mother_aadhar: "990011223344",
        mother_name: "Fatima Khan",
        hospital_receipt_number: "MAX-2024-033",
        parent_aadhar: "889900112233",
        city: "Mumbai",
      } as BirthRecordData,
      hospital_name: "Max Healthcare Mumbai",
    },
    // Rejected records
    {
      id: "rec-008",
      created_at: new Date(2024, 0, 30).toISOString(),
      updated_at: new Date(2024, 1, 20).toISOString(),
      type: "birth",
      name: "Priya Malhotra",
      aadhar: "445566778899",
      parent_aadhar: "556677889900",
      hospital_id: "hosp-2",
      hospital_name: "Max Healthcare Mumbai",
      city: "Mumbai",
      status: "rejected",
      details: {
        child_name: "Priya Malhotra",
        child_gender: "female",
        date_of_birth: "2024-01-30",
        place_of_birth: "Mumbai",
        father_aadhar: "556677889900",
        father_name: "Arjun Malhotra",
        mother_aadhar: "667788990011",
        mother_name: "Kavya Malhotra",
        hospital_receipt_number: "MAX-2024-015",
        parent_aadhar: "556677889900",
        city: "Mumbai",
      } as BirthRecordData,
      hospital_name: "Max Healthcare Mumbai",
      approved_by: "Registrar",
      approved_at: new Date(2024, 1, 20).toISOString(),
      rejection_reason:
        "Incomplete parent Aadhaar details. Please resubmit with valid documentation.",
    },

    // ============= BANGALORE RECORDS =============
    // Approved records
    {
      id: "rec-004",
      created_at: new Date(2024, 2, 18).toISOString(),
      updated_at: new Date(2024, 3, 15).toISOString(),
      type: "birth",
      name: "Isha Reddy",
      aadhar: "876543210987",
      parent_aadhar: "789012345678",
      hospital_id: "hosp-3",
      hospital_name: "Fortis Healthcare Bangalore",
      city: "Bangalore",
      status: "approved",
      details: {
        child_name: "Isha Reddy",
        child_gender: "female",
        date_of_birth: "2024-03-18",
        place_of_birth: "Bangalore",
        father_aadhar: "789012345678",
        father_name: "Arun Reddy",
        mother_aadhar: "890123456789",
        mother_name: "Divya Reddy",
        hospital_receipt_number: "FOR-2024-028",
        parent_aadhar: "789012345678",
        city: "Bangalore",
      } as BirthRecordData,
      unique_id: "ISH-876543210987-2024MAR-6N8K",
      hash: "D5C3F7E2B1A9D6C4",
      approved_by: "Registrar",
      approved_at: new Date(2024, 3, 15).toISOString(),
    },
    {
      id: "rec-012",
      created_at: new Date(2023, 11, 20).toISOString(),
      updated_at: new Date(2024, 1, 15).toISOString(),
      type: "birth",
      name: "Deepak Nair",
      aadhar: "889900112233",
      parent_aadhar: "990011223344",
      hospital_id: "hosp-3",
      hospital_name: "Fortis Healthcare Bangalore",
      city: "Bangalore",
      status: "approved",
      details: {
        child_name: "Deepak Nair",
        child_gender: "male",
        date_of_birth: "2023-12-20",
        place_of_birth: "Bangalore",
        father_aadhar: "990011223344",
        father_name: "Sanjay Nair",
        mother_aadhar: "001122334455",
        mother_name: "Rekha Nair",
        hospital_receipt_number: "FOR-2024-002",
        parent_aadhar: "990011223344",
        city: "Bangalore",
      } as BirthRecordData,
      unique_id: "DEE-889900112233-2024JAN-4R6S",
      hash: "E4B5D2F8A1C9E3F7",
      approved_by: "Registrar",
      approved_at: new Date(2024, 1, 15).toISOString(),
    },
    // Pending records
    {
      id: "rec-006",
      created_at: new Date(2024, 3, 22).toISOString(),
      updated_at: new Date(2024, 3, 22).toISOString(),
      type: "death",
      name: "Savitri Devi",
      aadhar: "112233445566",
      parent_aadhar: "223344556677",
      hospital_id: "hosp-3",
      hospital_name: "Fortis Healthcare Bangalore",
      city: "Bangalore",
      status: "pending",
      details: {
        deceased_name: "Savitri Devi",
        deceased_gender: "female",
        date_of_death: "2024-04-22",
        place_of_death: "Bangalore",
        cause_of_death: "Natural Causes",
        relative_1_aadhar: "223344556677",
        relative_1_name: "Amit Devi",
        relative_1_relation: "Son",
        relative_2_aadhar: "334455667788",
        relative_2_name: "Pooja Devi",
        relative_2_relation: "Daughter",
        hospital_receipt_number: "FOR-2024-D089",
        parent_aadhar: "223344556677",
        city: "Bangalore",
      } as DeathRecordData,
      hospital_name: "Fortis Healthcare Bangalore",
    },
    // Rejected records
    {
      id: "rec-009",
      created_at: new Date(2024, 1, 10).toISOString(),
      updated_at: new Date(2024, 2, 8).toISOString(),
      type: "death",
      name: "Vikram Yadav",
      aadhar: "556677889900",
      parent_aadhar: "667788990011",
      hospital_id: "hosp-3",
      hospital_name: "Fortis Healthcare Bangalore",
      city: "Bangalore",
      status: "rejected",
      details: {
        deceased_name: "Vikram Yadav",
        deceased_gender: "male",
        date_of_death: "2024-02-10",
        place_of_death: "Bangalore",
        cause_of_death: "Natural Causes",
        relative_1_aadhar: "667788990011",
        relative_1_name: "Sita Yadav",
        relative_1_relation: "Daughter",
        relative_2_aadhar: "778899001122",
        relative_2_name: "Mohan Yadav",
        relative_2_relation: "Son",
        hospital_receipt_number: "FOR-2024-D051",
        parent_aadhar: "667788990011",
        city: "Bangalore",
      } as DeathRecordData,
      hospital_name: "Fortis Healthcare Bangalore",
      approved_by: "Registrar",
      approved_at: new Date(2024, 2, 8).toISOString(),
      rejection_reason:
        "Death certificate does not match hospital records. Please contact hospital for clarification.",
    },

    // ============= CHHATRAPATI SAMBHAJI NAGAR RECORDS =============
    // Approved records
    {
      id: "rec-020",
      created_at: new Date(2024, 1, 12).toISOString(),
      updated_at: new Date(2024, 2, 3).toISOString(),
      type: "birth",
      name: "Akshay Rathod",
      aadhar: "123456789111",
      parent_aadhar: "234567891111",
      hospital_id: "hosp-4",
      hospital_name: "Aurangabad Medical Center",
      city: "Chhatrapati Sambhaji Nagar",
      status: "approved",
      details: {
        child_name: "Akshay Rathod",
        child_gender: "male",
        date_of_birth: "2024-02-12",
        place_of_birth: "Chhatrapati Sambhaji Nagar",
        father_aadhar: "234567891111",
        father_name: "Devendra Rathod",
        mother_aadhar: "345678912222",
        mother_name: "Sunita Rathod",
        hospital_receipt_number: "AUR-2024-031",
        parent_aadhar: "234567891111",
        city: "Chhatrapati Sambhaji Nagar",
      } as BirthRecordData,
      unique_id: "AKS-123456789111-2024FEB-7M3N",
      hash: "F9E3C1B5D7A2F4E8",
      approved_by: "Registrar",
      approved_at: new Date(2024, 2, 3).toISOString(),
    },
    {
      id: "rec-021",
      created_at: new Date(2024, 0, 25).toISOString(),
      updated_at: new Date(2024, 2, 1).toISOString(),
      type: "death",
      name: "Madhav Patil",
      aadhar: "345678912222",
      parent_aadhar: "456789023333",
      hospital_id: "hosp-4",
      hospital_name: "Aurangabad Medical Center",
      city: "Chhatrapati Sambhaji Nagar",
      status: "approved",
      details: {
        deceased_name: "Madhav Patil",
        deceased_gender: "male",
        date_of_death: "2024-01-25",
        place_of_death: "Chhatrapati Sambhaji Nagar",
        cause_of_death: "Heart Disease",
        relative_1_aadhar: "456789023333",
        relative_1_name: "Hari Patil",
        relative_1_relation: "Son",
        relative_2_aadhar: "567890134444",
        relative_2_name: "Maya Patil",
        relative_2_relation: "Daughter",
        hospital_receipt_number: "AUR-2024-D012",
        parent_aadhar: "456789023333",
        city: "Chhatrapati Sambhaji Nagar",
      } as DeathRecordData,
      unique_id: "MAD-345678912222-2024JAN-9O4P",
      hash: "G8F2D9E4C1A5B7F3",
      approved_by: "Registrar",
      approved_at: new Date(2024, 2, 1).toISOString(),
    },
    // Pending records
    {
      id: "rec-022",
      created_at: new Date(2024, 3, 18).toISOString(),
      updated_at: new Date(2024, 3, 18).toISOString(),
      type: "birth",
      name: "Tanvi Kadam",
      aadhar: "456789023333",
      parent_aadhar: "567890134444",
      hospital_id: "hosp-4",
      hospital_name: "Aurangabad Medical Center",
      city: "Chhatrapati Sambhaji Nagar",
      status: "pending",
      details: {
        child_name: "Tanvi Kadam",
        child_gender: "female",
        date_of_birth: "2024-04-18",
        place_of_birth: "Chhatrapati Sambhaji Nagar",
        father_aadhar: "567890134444",
        father_name: "Nitin Kadam",
        mother_aadhar: "678901245555",
        mother_name: "Pranjali Kadam",
        hospital_receipt_number: "AUR-2024-048",
        parent_aadhar: "567890134444",
        city: "Chhatrapati Sambhaji Nagar",
      } as BirthRecordData,
      hospital_name: "Aurangabad Medical Center",
    },
    // Rejected records
    {
      id: "rec-023",
      created_at: new Date(2024, 1, 5).toISOString(),
      updated_at: new Date(2024, 2, 20).toISOString(),
      type: "birth",
      name: "Shravya Waghmare",
      aadhar: "567890134444",
      parent_aadhar: "678901245555",
      hospital_id: "hosp-4",
      hospital_name: "Aurangabad Medical Center",
      city: "Chhatrapati Sambhaji Nagar",
      status: "rejected",
      details: {
        child_name: "Shravya Waghmare",
        child_gender: "female",
        date_of_birth: "2024-02-05",
        place_of_birth: "Chhatrapati Sambhaji Nagar",
        father_aadhar: "678901245555",
        father_name: "Abhijit Waghmare",
        mother_aadhar: "789012356666",
        mother_name: "Amrita Waghmare",
        hospital_receipt_number: "AUR-2024-019",
        parent_aadhar: "678901245555",
        city: "Chhatrapati Sambhaji Nagar",
      } as BirthRecordData,
      hospital_name: "Aurangabad Medical Center",
      approved_by: "Registrar",
      approved_at: new Date(2024, 2, 20).toISOString(),
      rejection_reason:
        "Father identity verification failed. Please resubmit with valid government ID.",
    },

    // ============= AURANGABAD RECORDS =============
    // Approved records
    {
      id: "rec-030",
      created_at: new Date(2024, 2, 10).toISOString(),
      updated_at: new Date(2024, 3, 5).toISOString(),
      type: "birth",
      name: "Vedant Lokhande",
      aadhar: "678901245555",
      parent_aadhar: "789012356666",
      hospital_id: "hosp-5",
      hospital_name: "Medical Trust Hospital Aurangabad",
      city: "Aurangabad",
      status: "approved",
      details: {
        child_name: "Vedant Lokhande",
        child_gender: "male",
        date_of_birth: "2024-03-10",
        place_of_birth: "Aurangabad",
        father_aadhar: "789012356666",
        father_name: "Sudhir Lokhande",
        mother_aadhar: "890123467777",
        mother_name: "Nisha Lokhande",
        hospital_receipt_number: "MTH-2024-055",
        parent_aadhar: "789012356666",
        city: "Aurangabad",
      } as BirthRecordData,
      unique_id: "VED-678901245555-2024MAR-2Q5R",
      hash: "H7G4E8F2B5D1A9C3",
      approved_by: "Registrar",
      approved_at: new Date(2024, 3, 5).toISOString(),
    },
    {
      id: "rec-031",
      created_at: new Date(2024, 1, 8).toISOString(),
      updated_at: new Date(2024, 2, 18).toISOString(),
      type: "death",
      name: "Govind Reddy",
      aadhar: "789012356666",
      parent_aadhar: "890123467777",
      hospital_id: "hosp-5",
      hospital_name: "Medical Trust Hospital Aurangabad",
      city: "Aurangabad",
      status: "approved",
      details: {
        deceased_name: "Govind Reddy",
        deceased_gender: "male",
        date_of_death: "2024-02-08",
        place_of_death: "Aurangabad",
        cause_of_death: "Respiratory Illness",
        relative_1_aadhar: "890123467777",
        relative_1_name: "Ravi Reddy",
        relative_1_relation: "Son",
        relative_2_aadhar: "901234578888",
        relative_2_name: "Chandrika Reddy",
        relative_2_relation: "Daughter",
        hospital_receipt_number: "MTH-2024-D024",
        parent_aadhar: "890123467777",
        city: "Aurangabad",
      } as DeathRecordData,
      unique_id: "GOV-789012356666-2024FEB-1S6T",
      hash: "I6H3F7E9A2C4D8B1",
      approved_by: "Registrar",
      approved_at: new Date(2024, 2, 18).toISOString(),
    },
    // Pending records
    {
      id: "rec-032",
      created_at: new Date(2024, 3, 20).toISOString(),
      updated_at: new Date(2024, 3, 20).toISOString(),
      type: "birth",
      name: "Aarav Deshmukh",
      aadhar: "890123467777",
      parent_aadhar: "901234578888",
      hospital_id: "hosp-5",
      hospital_name: "Medical Trust Hospital Aurangabad",
      city: "Aurangabad",
      status: "pending",
      details: {
        child_name: "Aarav Deshmukh",
        child_gender: "male",
        date_of_birth: "2024-04-20",
        place_of_birth: "Aurangabad",
        father_aadhar: "901234578888",
        father_name: "Rohit Deshmukh",
        mother_aadhar: "012345689999",
        mother_name: "Shalini Deshmukh",
        hospital_receipt_number: "MTH-2024-062",
        parent_aadhar: "901234578888",
        city: "Aurangabad",
      } as BirthRecordData,
      hospital_name: "Medical Trust Hospital Aurangabad",
    },
    // Rejected records
    {
      id: "rec-033",
      created_at: new Date(2024, 0, 20).toISOString(),
      updated_at: new Date(2024, 1, 25).toISOString(),
      type: "death",
      name: "Seema Wagh",
      aadhar: "901234578888",
      parent_aadhar: "012345689999",
      hospital_id: "hosp-5",
      hospital_name: "Medical Trust Hospital Aurangabad",
      city: "Aurangabad",
      status: "rejected",
      details: {
        deceased_name: "Seema Wagh",
        deceased_gender: "female",
        date_of_death: "2024-01-20",
        place_of_death: "Aurangabad",
        cause_of_death: "Natural Causes",
        relative_1_aadhar: "012345689999",
        relative_1_name: "Anuj Wagh",
        relative_1_relation: "Son",
        relative_2_aadhar: "123456790000",
        relative_2_name: "Priya Wagh",
        relative_2_relation: "Daughter",
        hospital_receipt_number: "MTH-2024-D008",
        parent_aadhar: "012345689999",
        city: "Aurangabad",
      } as DeathRecordData,
      hospital_name: "Medical Trust Hospital Aurangabad",
      approved_by: "Registrar",
      approved_at: new Date(2024, 1, 25).toISOString(),
      rejection_reason:
        "Relative age discrepancy. Deceased age does not match Aadhaar records.",
    },

    // ============= NASHIK RECORDS =============
    // Approved records
    {
      id: "rec-040",
      created_at: new Date(2024, 0, 28).toISOString(),
      updated_at: new Date(2024, 2, 12).toISOString(),
      type: "birth",
      name: "Lakshya Sawant",
      aadhar: "012345689999",
      parent_aadhar: "123456790000",
      hospital_id: "hosp-6",
      hospital_name: "Nashik Civil Hospital",
      city: "Nashik",
      status: "approved",
      details: {
        child_name: "Lakshya Sawant",
        child_gender: "male",
        date_of_birth: "2024-01-28",
        place_of_birth: "Nashik",
        father_aadhar: "123456790000",
        father_name: "Sanjay Sawant",
        mother_aadhar: "234567801111",
        mother_name: "Anjali Sawant",
        hospital_receipt_number: "NCH-2024-037",
        parent_aadhar: "123456790000",
        city: "Nashik",
      } as BirthRecordData,
      unique_id: "LAK-012345689999-2024JAN-3U7V",
      hash: "J5I8D4G1F9E2B6C5",
      approved_by: "Registrar",
      approved_at: new Date(2024, 2, 12).toISOString(),
    },
    {
      id: "rec-041",
      created_at: new Date(2024, 3, 1).toISOString(),
      updated_at: new Date(2024, 3, 28).toISOString(),
      type: "death",
      name: "Satish Gaikwad",
      aadhar: "123456790000",
      parent_aadhar: "234567801111",
      hospital_id: "hosp-6",
      hospital_name: "Nashik Civil Hospital",
      city: "Nashik",
      status: "approved",
      details: {
        deceased_name: "Satish Gaikwad",
        deceased_gender: "male",
        date_of_death: "2024-04-01",
        place_of_death: "Nashik",
        cause_of_death: "Natural Causes",
        relative_1_aadhar: "234567801111",
        relative_1_name: "Vijay Gaikwad",
        relative_1_relation: "Son",
        relative_2_aadhar: "345678912222",
        relative_2_name: "Jyoti Gaikwad",
        relative_2_relation: "Daughter",
        hospital_receipt_number: "NCH-2024-D018",
        parent_aadhar: "234567801111",
        city: "Nashik",
      } as DeathRecordData,
      unique_id: "SAT-123456790000-2024APR-8W3X",
      hash: "K4J7E5H2G8F1A3D9",
      approved_by: "Registrar",
      approved_at: new Date(2024, 3, 28).toISOString(),
    },
    // Pending records
    {
      id: "rec-042",
      created_at: new Date(2024, 3, 15).toISOString(),
      updated_at: new Date(2024, 3, 15).toISOString(),
      type: "birth",
      name: "Kavya Bhalerao",
      aadhar: "234567801111",
      parent_aadhar: "345678912222",
      hospital_id: "hosp-6",
      hospital_name: "Nashik Civil Hospital",
      city: "Nashik",
      status: "pending",
      details: {
        child_name: "Kavya Bhalerao",
        child_gender: "female",
        date_of_birth: "2024-04-15",
        place_of_birth: "Nashik",
        father_aadhar: "345678912222",
        father_name: "Gaurav Bhalerao",
        mother_aadhar: "456789023333",
        mother_name: "Neelam Bhalerao",
        hospital_receipt_number: "NCH-2024-051",
        parent_aadhar: "345678912222",
        city: "Nashik",
      } as BirthRecordData,
      hospital_name: "Nashik Civil Hospital",
    },
    // Rejected records
    {
      id: "rec-043",
      created_at: new Date(2024, 2, 22).toISOString(),
      updated_at: new Date(2024, 3, 10).toISOString(),
      type: "birth",
      name: "Ritik Suthar",
      aadhar: "345678912222",
      parent_aadhar: "456789023333",
      hospital_id: "hosp-6",
      hospital_name: "Nashik Civil Hospital",
      city: "Nashik",
      status: "rejected",
      details: {
        child_name: "Ritik Suthar",
        child_gender: "male",
        date_of_birth: "2024-03-22",
        place_of_birth: "Nashik",
        father_aadhar: "456789023333",
        father_name: "Ravi Suthar",
        mother_aadhar: "567890134444",
        mother_name: "Soumya Suthar",
        hospital_receipt_number: "NCH-2024-044",
        parent_aadhar: "456789023333",
        city: "Nashik",
      } as BirthRecordData,
      hospital_name: "Nashik Civil Hospital",
      approved_by: "Registrar",
      approved_at: new Date(2024, 3, 10).toISOString(),
      rejection_reason:
        "Mother Aadhaar could not be verified. Please contact hospital for assistance.",
    },
  ];

  // Create corresponding timeline entries
  demoRecords.forEach((record) => {
    const timelineEntry: StatusTimeline = {
      id: `tl-${record.id}`,
      created_at: record.created_at,
      record_id: record.id,
      stage:
        record.status === "approved"
          ? "approved"
          : record.status === "rejected"
            ? "rejected"
            : "submitted",
      notes:
        record.status === "approved"
          ? `Approved by ${record.approved_by}. Unique ID: ${record.unique_id}`
          : record.status === "rejected"
            ? `Rejected: ${record.rejection_reason}`
            : `Record submitted by ${record.hospital_name}`,
    };
    demoTimeline.push(timelineEntry);
  });
};

// Initialize demo records on module load
if (isDemoMode) {
  initializeDemoRecords();
}

// Generate unique ID: Aadhaar + timestamp + random string
export const generateUniqueId = (aadhar: string): string => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${aadhar}-${timestamp}-${random}`;
};

// Generate simple hash (mock SHA256)
export const generateHash = (data: string): string => {
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16).toUpperCase().padStart(16, "0");
};

// Create record
export const createRecord = async (
  type: "birth" | "death",
  name: string,
  aadhar: string,
  parentAadhar: string,
  details: BirthRecordData | DeathRecordData,
  hospitalId: string,
  hospitalName: string,
) => {
  if (isDemoMode) {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const record: RegistrationRecord = {
      id: `rec-${Date.now()}`,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      type,
      name,
      aadhar,
      parent_aadhar: parentAadhar,
      details,
      status: "pending",
      hospital_id: hospitalId,
      hospital_name: hospitalName,
    };

    demoRecords.unshift(record);

    // Add timeline entry
    const timelineEntry: StatusTimeline = {
      id: `tl-${Date.now()}`,
      created_at: new Date().toISOString(),
      record_id: record.id,
      stage: "submitted",
      notes: `Record submitted by ${hospitalName}`,
    };
    demoTimeline.push(timelineEntry);

    return { data: record, error: null };
  }

  const { data, error } = await supabase
    .from("registration_records")
    .insert({
      type,
      name,
      aadhar,
      parent_aadhar: parentAadhar,
      details,
      status: "pending",
      hospital_id: hospitalId,
      hospital_name: hospitalName,
    })
    .select()
    .single();

  if (!error && data) {
    // Add timeline entry
    await supabase.from("status_timeline").insert({
      record_id: data.id,
      stage: "submitted",
      notes: `Record submitted by ${hospitalName}`,
    });
  }

  return { data: data as RegistrationRecord | null, error };
};

// Fetch all records (for admin)
export const fetchAllRecords = async () => {
  if (isDemoMode) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { data: demoRecords, error: null };
  }

  const { data, error } = await supabase
    .from("registration_records")
    .select("*")
    .order("created_at", { ascending: false });

  return { data: data as RegistrationRecord[] | null, error };
};

// Demo hospital mapping - deterministically assign session hospitalId to demo hospital
export const mapDemoHospitalId = (
  sessionHospitalId: string,
  sessionHospitalName?: string,
): string => {
  if (!isDemoMode) return sessionHospitalId;

  const demoHospitals = ["hosp-1", "hosp-2", "hosp-3"];

  // If it's already a demo hospital ID, use it directly
  if (demoHospitals.includes(sessionHospitalId)) {
    return sessionHospitalId;
  }

  // Otherwise, use hospital name to deterministically pick a demo hospital
  if (sessionHospitalName) {
    const hash = sessionHospitalName
      .split("")
      .reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return demoHospitals[hash % demoHospitals.length];
  }

  // Default to first demo hospital
  return "hosp-1";
};

// Fetch records by hospital
export const fetchRecordsByHospital = async (
  hospitalId: string,
  hospitalName?: string,
) => {
  if (isDemoMode) {
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Map the session hospital ID to a demo hospital ID
    const effectiveHospitalId = mapDemoHospitalId(hospitalId, hospitalName);
    const filtered = demoRecords.filter(
      (r) => r.hospital_id === effectiveHospitalId,
    );
    return { data: filtered, error: null };
  }

  const { data, error } = await supabase
    .from("registration_records")
    .select("*")
    .eq("hospital_id", hospitalId)
    .order("created_at", { ascending: false });

  return { data: data as RegistrationRecord[] | null, error };
};

// Fetch record by unique ID
export const fetchRecordByUniqueId = async (uniqueId: string) => {
  if (isDemoMode) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const record = demoRecords.find((r) => r.unique_id === uniqueId);
    return { data: record || null, error: null };
  }

  const { data, error } = await supabase
    .from("registration_records")
    .select("*")
    .eq("unique_id", uniqueId)
    .single();

  return { data: data as RegistrationRecord | null, error };
};

// Approve record
export const approveRecord = async (recordId: string, adminName: string) => {
  const uniqueId = generateUniqueId(recordId);
  const hash = generateHash(uniqueId + Date.now().toString());

  if (isDemoMode) {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const record = demoRecords.find((r) => r.id === recordId);
    if (!record) return { data: null, error: new Error("Record not found") };

    record.status = "approved";
    record.unique_id = uniqueId;
    record.hash = hash;
    record.approved_by = adminName;
    record.approved_at = new Date().toISOString();
    record.updated_at = new Date().toISOString();

    // Add timeline entry
    const timelineEntry: StatusTimeline = {
      id: `tl-${Date.now()}`,
      created_at: new Date().toISOString(),
      record_id: recordId,
      stage: "approved",
      notes: `Approved by ${adminName}. Unique ID: ${uniqueId}`,
    };
    demoTimeline.push(timelineEntry);

    return { data: record, error: null };
  }

  const { data, error } = await supabase
    .from("registration_records")
    .update({
      status: "approved",
      unique_id: uniqueId,
      hash,
      approved_by: adminName,
      approved_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", recordId)
    .select()
    .single();

  if (!error && data) {
    await supabase.from("status_timeline").insert({
      record_id: recordId,
      stage: "approved",
      notes: `Approved by ${adminName}. Unique ID: ${uniqueId}`,
    });
  }

  return { data: data as RegistrationRecord | null, error };
};

// Reject record
export const rejectRecord = async (
  recordId: string,
  adminName: string,
  reason: string,
) => {
  if (isDemoMode) {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const record = demoRecords.find((r) => r.id === recordId);
    if (!record) return { data: null, error: new Error("Record not found") };

    record.status = "rejected";
    record.rejection_reason = reason;
    record.approved_by = adminName;
    record.approved_at = new Date().toISOString();
    record.updated_at = new Date().toISOString();

    // Add timeline entry
    const timelineEntry: StatusTimeline = {
      id: `tl-${Date.now()}`,
      created_at: new Date().toISOString(),
      record_id: recordId,
      stage: "rejected",
      notes: `Rejected by ${adminName}. Reason: ${reason}`,
    };
    demoTimeline.push(timelineEntry);

    return { data: record, error: null };
  }

  const { data, error } = await supabase
    .from("registration_records")
    .update({
      status: "rejected",
      rejection_reason: reason,
      approved_by: adminName,
      approved_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", recordId)
    .select()
    .single();

  if (!error && data) {
    await supabase.from("status_timeline").insert({
      record_id: recordId,
      stage: "rejected",
      notes: `Rejected by ${adminName}. Reason: ${reason}`,
    });
  }

  return { data: data as RegistrationRecord | null, error };
};

// Get timeline for record
export const fetchRecordTimeline = async (recordId: string) => {
  if (isDemoMode) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const timeline = demoTimeline
      .filter((t) => t.record_id === recordId)
      .sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
    return { data: timeline, error: null };
  }

  const { data, error } = await supabase
    .from("status_timeline")
    .select("*")
    .eq("record_id", recordId)
    .order("created_at", { ascending: false });

  return { data: data as StatusTimeline[] | null, error };
};

// Get stats
export const fetchDashboardStats = async (hospitalId?: string) => {
  const { data: records, error } = hospitalId
    ? await fetchRecordsByHospital(hospitalId)
    : await fetchAllRecords();

  if (error || !records) {
    return { data: null, error };
  }

  const stats: DashboardStats = {
    total: records.length,
    approved: records.filter((r) => r.status === "approved").length,
    pending: records.filter((r) => r.status === "pending").length,
    rejected: records.filter((r) => r.status === "rejected").length,
  };

  return { data: stats, error: null };
};

// Generate and store OTP
export const generateOTP = async (uniqueId: string): Promise<string> => {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  if (isDemoMode) {
    // Remove any existing OTP for this uniqueId
    demoOTPs = demoOTPs.filter((o) => o.uniqueId !== uniqueId);

    // Store new OTP (expires in 10 minutes)
    demoOTPs.push({
      uniqueId,
      otp,
      expiresAt: Date.now() + 10 * 60 * 1000,
    });

    console.log(`Demo OTP for ${uniqueId}: ${otp}`);
    return otp;
  }

  // Store in Supabase (you'd need an otp_codes table)
  return otp;
};

// Verify OTP
export const verifyOTP = async (
  uniqueId: string,
  otp: string,
): Promise<boolean> => {
  if (isDemoMode) {
    const stored = demoOTPs.find((o) => o.uniqueId === uniqueId);
    if (!stored) return false;
    if (Date.now() > stored.expiresAt) return false;
    return stored.otp === otp;
  }

  return false;
};

console.log("🚀 JeevanChain Demo Mode:", isDemoMode ? "ENABLED" : "DISABLED");
