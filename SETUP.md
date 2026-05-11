# Blud AI - Supabase Integration Setup

## 🚀 Quick Setup Guide

### 1. Supabase Project Setup

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be ready (2-3 minutes)
3. Go to Settings > API to get your keys:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

### 2. Database Schema

1. Go to SQL Editor in your Supabase dashboard
2. Copy and paste the content from `supabase/migrations/001_initial_schema.sql`
3. Click "Run" to create all tables and policies

### 3. Google OAuth Setup

1. In Supabase Dashboard, go to Authentication > Providers
2. Enable Google provider
3. Go to [Google Cloud Console](https://console.cloud.google.com/)
4. Create a new project or select existing one
5. Enable Google+ API
6. Go to Credentials > Create Credentials > OAuth 2.0 Client ID
7. Set authorized redirect URIs:
   - `https://your-project-ref.supabase.co/auth/v1/callback`
8. Copy Client ID and Client Secret to Supabase Google provider settings

### 4. Environment Variables

1. Copy `.env.example` to `.env.local`
2. Fill in your Supabase credentials
3. Add your Groq API key for AI responses

### 5. Install Dependencies

\`\`\`bash
npm install @supabase/supabase-js @supabase/auth-helpers-nextjs
\`\`\`

### 6. Deploy to Vercel

1. Push your code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

## 🔧 Key Features

- ✅ Google OAuth authentication
- ✅ Persistent chat history
- ✅ Real-time session management
- ✅ Secure Row Level Security (RLS)
- ✅ Auto-scroll and loading indicators
- ✅ Production-ready and scalable
- ✅ Free tier compatible

## 📱 Usage

1. Users sign in with Google
2. Chat history is automatically saved
3. Sessions persist across refreshes
4. All data is user-scoped and secure

## 🛡️ Security

- Row Level Security enabled on all tables
- Users can only access their own data
- JWT-based authentication
- Secure OAuth flow

## 🚀 Production Ready

- Optimized database queries with indexes
- Proper error handling
- TypeScript throughout
- Scalable architecture
- Vercel deployment ready
