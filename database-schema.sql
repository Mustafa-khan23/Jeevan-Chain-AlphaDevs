-- JeevanChain Database Schema
-- Run this SQL in your Supabase SQL Editor to create the required tables

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('citizen', 'hospital', 'admin')),
  phone TEXT,
  address TEXT,
  aadhar_number TEXT UNIQUE, -- 12-digit Aadhar number
  is_active BOOLEAN DEFAULT true
);

-- Registration records table
CREATE TABLE IF NOT EXISTS public.registration_records (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  type TEXT NOT NULL CHECK (type IN ('birth', 'death')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  citizen_id UUID REFERENCES public.profiles(id),
  citizen_aadhar TEXT NOT NULL, -- 12-digit Aadhar number
  created_by UUID REFERENCES public.profiles(id),
  hospital_id UUID REFERENCES public.profiles(id),
  hospital_name TEXT NOT NULL,
  verified_by UUID REFERENCES public.profiles(id),
  verified_at TIMESTAMP WITH TIME ZONE,
  verification_notes TEXT,
  certificate_url TEXT,
  data JSONB NOT NULL -- Stores birth/death specific data
);

-- Status timeline table
CREATE TABLE IF NOT EXISTS public.status_timeline (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  record_id UUID NOT NULL REFERENCES public.registration_records(id) ON DELETE CASCADE,
  stage TEXT NOT NULL, -- hospital_submitted, admin_review, approved, rejected
  notes TEXT,
  created_by UUID REFERENCES public.profiles(id)
);

-- Notifications table
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  record_id UUID REFERENCES public.registration_records(id) ON DELETE CASCADE,
  type TEXT NOT NULL, -- status_update, certificate_ready, etc.
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  read BOOLEAN DEFAULT false
);

-- Indexes for better performance
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_aadhar ON public.profiles(aadhar_number);
CREATE INDEX IF NOT EXISTS idx_registration_records_status ON public.registration_records(status);
CREATE INDEX IF NOT EXISTS idx_registration_records_type ON public.registration_records(type);
CREATE INDEX IF NOT EXISTS idx_registration_records_citizen_aadhar ON public.registration_records(citizen_aadhar);
CREATE INDEX IF NOT EXISTS idx_registration_records_hospital_id ON public.registration_records(hospital_id);
CREATE INDEX IF NOT EXISTS idx_status_timeline_record_id ON public.status_timeline(record_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON public.notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON public.notifications(read);

-- Row Level Security (RLS) policies
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.registration_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.status_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON public.profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Registration records policies
CREATE POLICY "Users can view records related to them" ON public.registration_records
  FOR SELECT USING (
    citizen_id = auth.uid() OR 
    hospital_id = auth.uid() OR 
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Hospitals can create records" ON public.registration_records
  FOR INSERT WITH CHECK (
    hospital_id = auth.uid() AND 
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'hospital'
    )
  );

CREATE POLICY "Admins can update records" ON public.registration_records
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Status timeline policies
CREATE POLICY "Users can view timeline for accessible records" ON public.status_timeline
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.registration_records rr
      WHERE rr.id = record_id AND (
        rr.citizen_id = auth.uid() OR 
        rr.hospital_id = auth.uid() OR 
        EXISTS (
          SELECT 1 FROM public.profiles 
          WHERE id = auth.uid() AND role = 'admin'
        )
      )
    )
  );

-- Notifications policies
CREATE POLICY "Users can view own notifications" ON public.notifications
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "System can create notifications" ON public.notifications
  FOR INSERT WITH CHECK (true);

-- Function to automatically create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, aadhar_number)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', 'User'),
    COALESCE(NEW.raw_user_meta_data->>'role', 'citizen'),
    NEW.raw_user_meta_data->>'aadhar_number'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_registration_records_updated_at BEFORE UPDATE ON public.registration_records
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
