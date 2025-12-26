# Supabase Setup Guide for Noria

## Prerequisites
- A Supabase account (free tier available at https://supabase.com)

## Setup Steps

### 1. Create a Supabase Project
1. Go to https://supabase.com and sign in
2. Click "New Project"
3. Fill in your project details:
   - Name: Noria (or your preferred name)
   - Database Password: Choose a strong password
   - Region: Select the closest region to your users
4. Click "Create new project" and wait for it to initialize

### 2. Get Your API Credentials
1. In your Supabase project dashboard, go to Settings > API
2. Copy the following values:
   - **Project URL** (under "Project URL")
   - **Anon/Public Key** (under "Project API keys")

### 3. Configure Environment Variables
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Edit `.env` and add your credentials:
   ```
   VITE_SUPABASE_URL=your_project_url_here
   VITE_SUPABASE_ANON_KEY=your_anon_key_here
   ```

### 4. Run the Migration
1. In your Supabase dashboard, go to the SQL Editor
2. Open the file `/supabase/migrations/001_create_waitlist.sql`
3. Copy all the SQL code
4. Paste it into the SQL Editor in Supabase
5. Click "Run" to execute the migration

Alternatively, if you have the Supabase CLI installed:
```bash
supabase db push
```

### 5. Verify the Setup
1. In your Supabase dashboard, go to Table Editor
2. You should see a new table called `waitlist` with the following columns:
   - id (uuid)
   - first_name (text)
   - last_name (text)
   - email (text)
   - date_of_birth (date)
   - country (text)
   - language (text)
   - currency (text)
   - terms_accepted (boolean)
   - created_at (timestamp)
   - updated_at (timestamp)

## Testing the Waitlist Form
1. Start your development server: `npm run dev`
2. Navigate to the homepage
3. Click "Commencer gratuitement" or "Get Started Free"
4. Fill out the waitlist form
5. Submit the form
6. Check the `waitlist` table in Supabase to verify the entry was created

## Row Level Security (RLS)
The migration file includes RLS policies:
- **Public can INSERT**: Anyone can join the waitlist
- **Only authenticated users can SELECT**: Only admins can view waitlist entries

To view waitlist entries, you'll need to:
1. Create an admin user in Supabase Authentication
2. Sign in with that user to query the waitlist table

## Database Schema

```sql
CREATE TABLE waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  date_of_birth DATE NOT NULL,
  country TEXT NOT NULL,
  language TEXT NOT NULL CHECK (language IN ('fr', 'en', 'es')),
  currency TEXT NOT NULL,
  terms_accepted BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Troubleshooting

### "Invalid API key" error
- Make sure you copied the **anon/public** key, not the service role key
- Verify your `.env` file has the correct format
- Restart your development server after changing `.env`

### Form submission fails
- Check the browser console for errors
- Verify the migration was run successfully in Supabase
- Check RLS policies are correctly set up

### Can't see submitted entries
- Waitlist entries can only be viewed by authenticated users
- Sign in to the Supabase dashboard to view the data in Table Editor
