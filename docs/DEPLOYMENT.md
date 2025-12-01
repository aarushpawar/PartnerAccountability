# Deployment Guide

## Overview

This guide covers the complete deployment process for the Partner Accountability app, from initial setup to production deployment and ongoing maintenance.

## Prerequisites

### Required Accounts
- [ ] GitHub account (for code repository)
- [ ] Vercel account (for hosting) - Sign up at vercel.com
- [ ] Supabase account (for database/auth/storage) - Sign up at supabase.com

### Local Development Tools
- [ ] Node.js 18+ and npm
- [ ] Git
- [ ] VS Code (recommended) or preferred code editor
- [ ] Supabase CLI (optional but recommended)

## Part 1: Supabase Setup

### Step 1: Create Supabase Project

1. **Go to Supabase Dashboard**
   - Visit https://supabase.com/dashboard
   - Click "New Project"

2. **Configure Project**
   ```
   Name: partner-accountability
   Database Password: [Generate strong password, save to password manager]
   Region: Choose closest to your users
   Pricing Plan: Free
   ```

3. **Wait for Provisioning**
   - Takes ~2 minutes to spin up database
   - Note the project URL (format: https://xxx.supabase.co)

4. **Save Credentials**
   ```
   Project URL: https://[your-project].supabase.co
   Anon/Public Key: eyJ... (found in Settings > API)
   Service Role Key: eyJ... (found in Settings > API) - KEEP SECRET
   Database Password: [password from step 2]
   ```

### Step 2: Configure Database Schema

#### Option A: Using Supabase Dashboard (Easiest)

1. Go to **SQL Editor** in Supabase Dashboard
2. Click "New Query"
3. Copy the entire initial schema SQL from `E:\code\PartnerAccountability\supabase\migrations\20250101000000_initial_schema.sql`
4. Paste and click "Run"
5. Verify tables created in **Table Editor**

#### Option B: Using Supabase CLI (Recommended for version control)

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref [your-project-ref]

# Push migrations
supabase db push
```

### Step 3: Configure Storage Buckets

1. Go to **Storage** in Supabase Dashboard
2. Click "Create a new bucket"
3. Configure:
   ```
   Name: task-photos
   Public: Yes (files are read-only public)
   File size limit: 5MB
   Allowed MIME types: image/jpeg, image/png, image/webp
   ```

4. Set Storage Policies (SQL Editor):
   ```sql
   -- See SECURITY.md for complete storage policies
   -- Run the storage policy SQL from database schema
   ```

### Step 4: Configure Authentication

1. Go to **Authentication > Settings** in Supabase Dashboard

2. **Site URL Configuration**
   ```
   Site URL: http://localhost:3000 (for development)
   # Update to production URL after Vercel deployment
   ```

3. **Redirect URLs**
   ```
   Redirect URLs:
   - http://localhost:3000/**
   - https://your-app.vercel.app/** (add after deployment)
   ```

4. **Email Auth Settings**
   ```
   Enable Email Provider: Yes
   Confirm Email: No (for MVP, enable later)
   Secure Email Change: Yes
   ```

5. **Email Templates** (optional customization)
   - Customize confirmation, password reset emails
   - Add your app branding

### Step 5: Configure Row Level Security

RLS should be automatically enabled by the migration scripts. Verify:

1. Go to **Authentication > Policies**
2. Check that all tables have policies enabled
3. Test policies by querying as different users (see Testing section)

## Part 2: Vercel Deployment

### Step 1: Prepare Repository

```bash
# Initialize Git repository (if not already done)
cd E:\code\PartnerAccountability
git init

# Create .gitignore
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
.pnp
.pnp.js

# Testing
coverage/

# Next.js
.next/
out/
build/

# Production
dist/

# Environment
.env
.env.local
.env.production.local
.env.development.local
.env.test.local

# Vercel
.vercel

# TypeScript
*.tsbuildinfo
next-env.d.ts

# OS
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# Logs
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Misc
.turbo/
EOF

# Create .env.example
cat > .env.example << 'EOF'
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
EOF

# Add all files
git add .

# Initial commit
git commit -m "Initial commit: Partner Accountability App"
```

### Step 2: Push to GitHub

```bash
# Create new repository on GitHub (via web interface)
# Then push local repository

git remote add origin https://github.com/your-username/partner-accountability.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy to Vercel

#### Option A: Vercel Dashboard (Easiest)

1. **Go to Vercel Dashboard**
   - Visit https://vercel.com/dashboard
   - Click "Add New Project"

2. **Import Git Repository**
   - Select your GitHub repository
   - Click "Import"

3. **Configure Project**
   ```
   Framework Preset: Next.js (auto-detected)
   Root Directory: ./
   Build Command: next build (default)
   Output Directory: .next (default)
   Install Command: npm install (default)
   ```

4. **Add Environment Variables**
   Click "Environment Variables" and add:
   ```
   Name: NEXT_PUBLIC_SUPABASE_URL
   Value: https://[your-project].supabase.co
   Environments: Production, Preview, Development

   Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
   Value: eyJ... (your anon key)
   Environments: Production, Preview, Development

   Name: SUPABASE_SERVICE_ROLE_KEY
   Value: eyJ... (your service role key)
   Environments: Production, Preview, Development

   Name: NEXT_PUBLIC_APP_URL
   Value: https://[your-app].vercel.app
   Environments: Production
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait for build (2-3 minutes)
   - Deployment URL: `https://[your-app].vercel.app`

#### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# Setup and deploy? Yes
# Which scope? Your account
# Link to existing project? No
# Project name? partner-accountability
# Directory? ./
# Override settings? No

# Add environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel env add NEXT_PUBLIC_APP_URL

# Deploy to production
vercel --prod
```

### Step 4: Update Supabase Redirect URLs

1. Go back to **Supabase Dashboard > Authentication > URL Configuration**
2. Update Site URL:
   ```
   Site URL: https://[your-app].vercel.app
   ```
3. Add to Redirect URLs:
   ```
   https://[your-app].vercel.app/**
   ```

### Step 5: Verify Deployment

1. **Visit Your App**
   - Go to `https://[your-app].vercel.app`
   - Check that the site loads

2. **Test Authentication**
   - Try signing up with a test account
   - Verify email (if enabled)
   - Log in
   - Check that session persists

3. **Test Core Features**
   - Create a partnership
   - Create a task
   - Upload a photo
   - Send a message

4. **Check Logs**
   - Vercel Dashboard > Logs
   - Look for any errors

## Part 3: Custom Domain (Optional)

### Step 1: Purchase Domain
- Use Namecheap, Google Domains, Cloudflare, etc.
- Cost: ~$10-15/year

### Step 2: Add to Vercel

1. **Vercel Dashboard > Project Settings > Domains**
2. Add domain: `yourdomain.com`
3. Add www subdomain: `www.yourdomain.com`

### Step 3: Configure DNS

Follow Vercel's instructions to add DNS records:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### Step 4: Update Environment Variables

Update `NEXT_PUBLIC_APP_URL` in Vercel:
```
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### Step 5: Update Supabase

Update Site URL and Redirect URLs in Supabase to use your custom domain.

## Part 4: Monitoring & Maintenance

### Initial Monitoring Setup

#### Vercel Analytics (Free)

1. **Enable Vercel Analytics**
   - Go to Project Settings > Analytics
   - Enable Web Analytics (free)
   - Provides: Page views, Web Vitals, geographic data

#### Supabase Dashboard

1. **Monitor Database**
   - Dashboard > Database > Usage
   - Track: Database size, API requests, storage

2. **Monitor Auth**
   - Dashboard > Authentication > Users
   - Track: User signups, MAU

3. **Set Up Alerts**
   - Dashboard > Project Settings > Alerts
   - Configure email alerts for:
     - Database size > 400MB (80% of free tier)
     - Bandwidth > 1.5GB/month (75% of free tier)

#### Error Tracking with Sentry (Optional)

```bash
# Install Sentry
npm install @sentry/nextjs

# Initialize
npx @sentry/wizard@latest -i nextjs

# Configure in Vercel
vercel env add SENTRY_DSN
```

### Backup Strategy

#### Automated Backups (Supabase)
- **Frequency**: Daily automatic backups
- **Retention**: 7 days (free tier)
- **Location**: Supabase manages storage

#### Manual Backups (Recommended Monthly)

```bash
# Export database via Supabase Dashboard
# Database > Backups > Download

# Store in secure location (Google Drive, Dropbox, etc.)
# Naming: partner-accountability-backup-YYYY-MM-DD.sql
```

#### Test Restore Process (Quarterly)

```bash
# Create test Supabase project
# Restore from backup
# Verify data integrity
# Delete test project
```

### Update Schedule

#### Weekly
- [ ] Check Vercel deployment logs for errors
- [ ] Monitor Supabase usage (database size, bandwidth)
- [ ] Review user-reported issues (if any)

#### Monthly
- [ ] Update npm dependencies: `npm update`
- [ ] Review and update documentation
- [ ] Manual database backup
- [ ] Check for Supabase/Vercel service updates

#### Quarterly
- [ ] Security audit (review RLS policies, API routes)
- [ ] Test backup restore process
- [ ] Performance review (Web Vitals, API response times)
- [ ] Dependency security audit: `npm audit`

### Scaling Checklist

Monitor these metrics and upgrade when thresholds are reached:

| Metric | Free Tier Limit | Action Threshold | Action |
|--------|----------------|------------------|--------|
| Database Size | 500MB | 400MB (80%) | Archive old data or upgrade |
| Supabase Bandwidth | 2GB/month | 1.5GB (75%) | Optimize images or upgrade |
| Vercel Bandwidth | 100GB/month | 75GB (75%) | Unlikely to hit, but monitor |
| Storage | 1GB | 750MB (75%) | Delete old photos or upgrade |
| MAU | 50,000 | 1,000 | Upgrade to Supabase Pro |

## Part 5: Continuous Deployment

### Automatic Deployments

Vercel automatically deploys on git push:

```bash
# Make changes
git add .
git commit -m "feat: add new feature"

# Push to GitHub
git push origin main

# Vercel automatically:
# 1. Detects push
# 2. Builds the app
# 3. Runs type checks
# 4. Deploys to production
# 5. Notifies via email/Slack
```

### Branch Deployments

Vercel creates preview deployments for branches:

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes and push
git push origin feature/new-feature

# Vercel creates preview deployment at:
# https://partner-accountability-[hash]-username.vercel.app
```

### Deployment Workflow

```
Developer         GitHub          Vercel          Production
    |                |               |                |
    | git push       |               |                |
    |--------------->|               |                |
    |                | webhook       |                |
    |                |-------------->|                |
    |                |               | build & test   |
    |                |               |-------         |
    |                |               |      |         |
    |                |               |<------         |
    |                |               | deploy         |
    |                |               |--------------->|
    |                |               |                |
    |                | success email |                |
    |<--------------------------------------|         |
```

## Part 6: Rollback Procedure

If a deployment breaks production:

### Option A: Vercel Dashboard

1. Go to Vercel Dashboard > Deployments
2. Find the last working deployment
3. Click "..." > "Promote to Production"
4. Confirm rollback

### Option B: Git Revert

```bash
# Revert last commit
git revert HEAD

# Push to trigger new deployment
git push origin main
```

### Option C: Redeploy Previous Version

```bash
# Via Vercel CLI
vercel rollback
```

## Part 7: Database Migrations in Production

### Safe Migration Process

```bash
# 1. Create migration locally
npx supabase migration new add_new_feature

# 2. Write migration SQL
# Edit the generated file in supabase/migrations/

# 3. Test locally
npx supabase db reset  # Resets local DB and applies all migrations

# 4. Commit migration
git add supabase/migrations/
git commit -m "db: add new feature schema"

# 5. Apply to production
# Option A: Supabase Dashboard
# Go to Database > Migrations
# Paste SQL and run

# Option B: Supabase CLI
supabase db push --project-ref [your-project-ref]

# 6. Deploy code changes
git push origin main  # Vercel auto-deploys
```

### Rollback Migration

```sql
-- Include rollback SQL in migration comments
-- Example migration file:
/*
  UP MIGRATION
*/
ALTER TABLE tasks ADD COLUMN new_field TEXT;

/*
  DOWN MIGRATION (rollback)
*/
-- ALTER TABLE tasks DROP COLUMN new_field;
```

## Part 8: Security Checklist

Before going live, verify:

- [ ] All environment variables set correctly in Vercel
- [ ] `SUPABASE_SERVICE_ROLE_KEY` is server-side only (not exposed to client)
- [ ] RLS policies enabled on all tables
- [ ] CORS configured correctly (restrict to your domain)
- [ ] CSP headers configured
- [ ] File upload validation in place
- [ ] Rate limiting implemented
- [ ] HTTPS enforced (Vercel does this automatically)
- [ ] Error messages don't leak sensitive info
- [ ] Supabase redirect URLs only include your domains

## Part 9: Troubleshooting

### Common Issues

#### Build Fails on Vercel

**Symptoms**: Deployment fails during build step

**Solutions**:
```bash
# Check build logs in Vercel Dashboard

# Common fixes:
# 1. Type errors
npm run type-check  # Fix locally first

# 2. Missing dependencies
npm install  # Ensure package.json is up to date

# 3. Environment variables
# Verify all NEXT_PUBLIC_* vars are set in Vercel
```

#### Authentication Not Working

**Symptoms**: Users can't log in, session not persisting

**Solutions**:
1. Check Supabase redirect URLs include your domain
2. Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel
3. Check browser console for CORS errors
4. Verify cookies are being set (check browser dev tools > Application > Cookies)

#### Database Connection Errors

**Symptoms**: API routes return 500 errors, database queries fail

**Solutions**:
1. Check Supabase project is active (pauses after 1 week inactivity on free tier)
2. Verify `SUPABASE_SERVICE_ROLE_KEY` is set correctly in Vercel
3. Check Supabase dashboard for database errors
4. Verify RLS policies aren't blocking legitimate requests

#### Image Upload Fails

**Symptoms**: Photos don't upload, 403/404 errors

**Solutions**:
1. Verify storage bucket `task-photos` exists and is public
2. Check storage RLS policies are configured
3. Verify file size < 5MB
4. Check MIME type is allowed (jpeg/png/webp)
5. Verify Supabase storage URL is correct

### Getting Help

**Supabase Support**:
- Discord: https://discord.supabase.com
- GitHub Discussions: https://github.com/supabase/supabase/discussions
- Documentation: https://supabase.com/docs

**Vercel Support**:
- Discord: https://discord.gg/vercel
- GitHub Discussions: https://github.com/vercel/next.js/discussions
- Documentation: https://vercel.com/docs

**Next.js Support**:
- Discord: https://discord.gg/vercel
- GitHub Discussions: https://github.com/vercel/next.js/discussions
- Documentation: https://nextjs.org/docs

## Part 10: Cost Projection

### Current (Free Tier)
```
Vercel: $0/month
Supabase: $0/month
Domain (optional): $1/month
Total: $0-1/month
```

### At 50 Users
```
Vercel: $0/month (still within free tier)
Supabase: $0/month (still within free tier)
Total: $0-1/month
```

### At 100 Users (Projected)
```
Vercel: $0/month (still within free tier)
Supabase Pro: $25/month (for no pausing, better support)
Total: $25-26/month
```

### At 1,000 Users (Projected)
```
Vercel Pro: $20/month (1TB bandwidth)
Supabase Pro: $25/month (8GB database)
Total: $45-46/month
```

## Conclusion

You now have a production-ready deployment of the Partner Accountability app with:

- ✅ Secure database with RLS
- ✅ Authentication and authorization
- ✅ File storage for photos
- ✅ Automated deployments
- ✅ Monitoring and alerting
- ✅ Backup strategy
- ✅ Zero monthly cost (free tiers)

### Next Steps After Deployment

1. **Invite Test Users**: Invite 2-3 friends to test the app
2. **Monitor Usage**: Check Vercel and Supabase dashboards weekly
3. **Gather Feedback**: Create a simple feedback form
4. **Iterate**: Add features based on user feedback
5. **Document Changes**: Keep docs up to date

---

Document Version: 1.0
Last Updated: 2025-11-30
Author: Full-Stack Architect (Claude)
