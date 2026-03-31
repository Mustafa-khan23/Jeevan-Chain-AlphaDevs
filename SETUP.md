# JeevanChain Setup Guide

## Quick Start (Demo Mode)

The application automatically runs in demo mode when Supabase credentials are not configured.

### 1. Start Demo Mode
```bash
npm run dev
```

### 2. Demo Credentials
| Role | Email | Password |
|------|-------|----------|
| Citizen | `citizen@demo.com` | any |
| Hospital | `hospital@demo.com` | any |
| Admin | `admin@demo.com` | any |

## Production Setup

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Copy your Project URL and Anon Key

### 2. Set Up Database
1. Go to SQL Editor in Supabase
2. Run the SQL from `database-schema.sql`
3. This creates all required tables: profiles, registration_records, status_timeline, notifications

### 3. Configure Environment
Create `.env` file with:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

### 4. Run Application
```bash
npm run dev
```

## Features

### 🔐 Authentication
- User signup with role selection (Citizen/Hospital/Admin)
- Automatic profile creation
- Role-based dashboard redirection

### 📊 Dashboards

**Citizen Dashboard**
- Track birth/death registration requests by Aadhar
- Real-time status updates
- Interactive timeline showing progress
- Certificate download for approved records

**Hospital Dashboard**
- Birth registration form with parent details
- Death registration form with relative verification
- Record management and status tracking
- Hospital receipt number tracking

**Admin Dashboard**
- Civil Registry interface for all records
- Detailed record review with verification
- Approve/Reject actions with notes
- User management and system oversight

### 🔄 System Flow
1. Hospital submits birth/death record → Status: Pending
2. Admin reviews in Civil Registry dashboard
3. Admin approves/rejects with verification notes
4. Citizen sees updated status immediately
5. Approved records get certificate URL

## Database Schema

### Tables Created
- `profiles` - User profiles with roles and Aadhar
- `registration_records` - Birth/death registration data
- `status_timeline` - Status change history
- `notifications` - User notifications

### Security Features
- Row Level Security (RLS) policies
- Role-based access control
- Automatic profile creation on signup
- Timestamp tracking for all records

## Troubleshooting

### "Could not find table 'public.profiles'" Error
This means the database tables haven't been created. Solution:

1. **For Demo Mode**: Ensure no Supabase credentials are set in `.env`
2. **For Production**: Run the SQL from `database-schema.sql` in Supabase SQL Editor

### Demo Mode Not Working
Check that your `.env` file doesn't contain placeholder values:
```env
# These should be empty for demo mode
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

### Authentication Issues
- Clear browser localStorage
- Check Supabase project settings
- Verify RLS policies are correctly set

## Support

For issues:
1. Check browser console for specific errors
2. Verify Supabase connection
3. Ensure all SQL tables are created
4. Check environment variables
