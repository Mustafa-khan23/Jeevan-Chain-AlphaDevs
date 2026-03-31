# 🔧 Database Table Error Fix

## Problem
The error `"Could not find table 'public.profiles' in schema cache"` occurs because:
1. The application is trying to connect to Supabase
2. The database tables haven't been created yet
3. Demo mode fallback wasn't working properly

## Solution Applied

### 1. Fixed Demo Mode Detection ✅
Updated `src/lib/supabase.ts` to properly detect when Supabase credentials are missing:
```typescript
const hasCredentials = supabaseUrl && supabaseAnonKey && 
  supabaseUrl !== 'https://your-project-id.supabase.co' && 
  supabaseAnonKey !== 'your_anon_key_here';
```

### 2. Created Database Schema ✅
Added `database-schema.sql` with complete table structure:
- `profiles` - User profiles with roles and Aadhar
- `registration_records` - Birth/death registration data  
- `status_timeline` - Status change history
- `notifications` - User notifications

### 3. Added Debug Logging ✅
Console logs now show demo mode status:
```
🚀 JeevanChain Demo Mode: ENABLED
📋 Using demo data - no Supabase connection required
```

## How to Use

### Option 1: Demo Mode (Recommended for testing)
1. Ensure `.env` file is empty or contains placeholder values
2. Run `npm run dev`
3. Use demo credentials:
   - Citizen: `citizen@demo.com`
   - Hospital: `hospital@demo.com` 
   - Admin: `admin@demo.com`

### Option 2: Production Mode
1. Create Supabase project
2. Run `database-schema.sql` in Supabase SQL Editor
3. Configure `.env` with real credentials
4. Run `npm run dev`

## Verification

The application should now:
- ✅ Start in demo mode automatically when no Supabase credentials
- ✅ Show demo mode status in console
- ✅ Load demo data without database errors
- ✅ Allow full testing of all features

## Files Modified
- `src/lib/supabase.ts` - Fixed demo mode detection
- `database-schema.sql` - Added complete database schema
- `SETUP.md` - Added comprehensive setup guide
