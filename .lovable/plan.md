

# Deploy the `submit-inquiry` Edge Function

## What's Ready
The edge function code at `supabase/functions/submit-inquiry/index.ts` is complete with:
- CORS handling
- Server-side validation (required fields, email format)
- IP capture and rate limiting (3/hour per IP)
- Spam keyword detection
- Lead score calculation
- Insert into the `inquiries` table (which you've already created)

The config at `supabase/config.toml` has `verify_jwt = false` set correctly.

## Action Required
No code changes needed. The edge function just needs to be **deployed** to your connected Supabase project. Lovable should automatically deploy it when changes are saved.

If it doesn't auto-deploy, the function can be deployed manually via the Supabase CLI:
```
supabase functions deploy submit-inquiry --no-verify-jwt
```

## Environment Variables
`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are automatically available in all Supabase Edge Functions -- no manual secret setup is needed for these two.

## After Deployment
Once deployed, the full flow will work:
1. User fills out the inquiry form on any page
2. Form calls the `submit-inquiry` edge function
3. Edge function validates, scores, and inserts the data into the `inquiries` table
4. Admin visits `/admin/inquiries` to see all submissions

