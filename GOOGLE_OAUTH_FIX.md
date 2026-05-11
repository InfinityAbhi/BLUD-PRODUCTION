# 🚨 URGENT: Google Cloud Console OAuth Fix

## The Problem
"Flow state not found" means Google doesn't recognize your callback URLs.

## The Solution
Add BOTH of these URLs to your Google Cloud Console:

### 1. Go to Google Cloud Console
https://console.cloud.google.com/apis/credentials

### 2. Find your OAuth 2.0 Client ID
Click on your existing OAuth client

### 3. Add These Authorized Redirect URIs:
\`\`\`
https://cdnkeyyckkydpuedhgst.supabase.co/auth/v1/callback
https://bludai.app/auth/callback
\`\`\`

### 4. Save the Configuration
Click "Save" in Google Cloud Console

### 5. Wait 5-10 Minutes
Google OAuth changes can take a few minutes to propagate

## Why Both URLs?
- **Supabase URL**: Handles the OAuth exchange
- **Your App URL**: Where users get redirected after auth

## Test After Update
1. Clear browser cache/cookies
2. Try Google sign-in again
3. Should work within 10 minutes of saving
