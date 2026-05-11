# 🔧 Google OAuth Troubleshooting Guide

## Common Issues & Solutions

### 1. Blank Page After "Continue with Google"

**Symptoms:** Page shows only a document icon after clicking Google sign-in

**Causes & Solutions:**

#### A. Missing Environment Variables
\`\`\`bash
# Check your .env.local file has:
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
\`\`\`

#### B. Supabase Google OAuth Not Configured
1. Go to Supabase Dashboard → Authentication → Providers
2. Enable Google provider
3. Add your Google OAuth credentials

#### C. Google Cloud Console Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create/select project
3. Enable Google+ API (or Google Identity API)
4. Create OAuth 2.0 Client ID
5. Add authorized redirect URIs:
   \`\`\`
   https://your-project-ref.supabase.co/auth/v1/callback
   \`\`\`

#### D. Incorrect Redirect URL
Make sure your callback URL matches exactly:
- In Google Cloud Console: `https://your-project-ref.supabase.co/auth/v1/callback`
- In your app: `/auth/callback` page exists

### 2. Quick Debug Steps

1. **Check Browser Console:**
   - Open Developer Tools → Console
   - Look for error messages
   - Check Network tab for failed requests

2. **Verify Environment Variables:**
   - Use the Debug Panel in development mode
   - Check if Supabase URL and keys are loaded

3. **Test Supabase Connection:**
   \`\`\`javascript
   // In browser console:
   console.log(window.location.origin + '/auth/callback')
   \`\`\`

### 3. Step-by-Step Fix

1. **Restart Development Server:**
   \`\`\`bash
   npm run dev
   \`\`\`

2. **Clear Browser Cache:**
   - Hard refresh (Ctrl+Shift+R)
   - Clear cookies for localhost

3. **Check Supabase Project Status:**
   - Ensure project is not paused
   - Verify database is accessible

4. **Verify Google OAuth Setup:**
   - Client ID and Secret in Supabase
   - Correct redirect URLs
   - OAuth consent screen configured

### 4. Production Deployment

When deploying to Vercel:
1. Add environment variables in Vercel dashboard
2. Update Google OAuth redirect URLs:
   \`\`\`
   https://your-domain.vercel.app/auth/callback
   https://your-project-ref.supabase.co/auth/v1/callback
   \`\`\`

### 5. Test Authentication Flow

1. Click "Continue with Google"
2. Should redirect to Google OAuth
3. After Google consent, should redirect to `/auth/callback`
4. Should then redirect to `/dashboard`

If any step fails, check the console for specific error messages.
