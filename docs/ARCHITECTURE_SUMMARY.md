# Partner Accountability App - Architecture Summary

## Executive Overview

Complete architecture documentation for a zero-cost, production-ready Partner Accountability web application supporting ~10 users with a clear path to scale.

**Total Monthly Cost**: $0 (free tier only)
**Development Timeline**: 2-3 weeks for MVP
**Tech Stack**: Next.js + Supabase + Vercel (all JavaScript/TypeScript)

---

## Technology Stack

### Frontend & Backend
- **Framework**: Next.js 14+ (App Router) with TypeScript
- **UI Framework**: shadcn/ui + Tailwind CSS
- **State Management**: React Context + TanStack Query (SWR)
- **API**: Next.js API Routes (serverless functions)
- **Deployment**: Vercel (100GB bandwidth/month free)

### Database & Backend Services
- **Database**: Supabase PostgreSQL (500MB free)
- **Authentication**: Supabase Auth (JWT-based)
- **File Storage**: Supabase Storage (1GB free)
- **Real-time**: Supabase Realtime (WebSocket)
- **Email**: Supabase Auth emails (transactional)

### Development Tools
- **Validation**: Zod schemas
- **Forms**: React Hook Form
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Date Handling**: date-fns

---

## System Architecture

```
┌─────────────────────────────────────────┐
│         Users (Browser)                 │
│  - React App with Server Components     │
│  - Client-side routing                  │
│  - Real-time WebSocket connections      │
└───────────────┬─────────────────────────┘
                │ HTTPS/WSS
                ↓
┌─────────────────────────────────────────┐
│      Vercel Edge Network (CDN)          │
│  ┌──────────────────────────────────┐   │
│  │   Next.js Application            │   │
│  │  - Server Components (RSC)       │   │
│  │  - API Routes (Serverless)       │   │
│  │  - Static Assets                 │   │
│  └──────────────────────────────────┘   │
└───────────────┬─────────────────────────┘
                │ PostgreSQL Protocol / REST
                ↓
┌─────────────────────────────────────────┐
│        Supabase Platform                │
│  ┌────────────┐  ┌──────────────────┐   │
│  │ PostgreSQL │  │  Authentication  │   │
│  │  Database  │  │  (JWT + RLS)     │   │
│  │  + RLS     │  │                  │   │
│  └────────────┘  └──────────────────┘   │
│  ┌────────────┐  ┌──────────────────┐   │
│  │   Storage  │  │   Realtime       │   │
│  │  (S3-like) │  │  (WebSocket)     │   │
│  └────────────┘  └──────────────────┘   │
└─────────────────────────────────────────┘
```

---

## Database Schema Overview

### Core Tables

1. **profiles** (extends Supabase auth.users)
   - User profile data
   - Points balance
   - Avatar, display name

2. **partnerships**
   - 2-person accountability pairs
   - Status: pending, active, declined, ended
   - Bidirectional relationship

3. **tasks**
   - Assigned by creator to assignee
   - Points value, deadline, status
   - Optional photo proof
   - Can be public or private

4. **habits**
   - Negative habits to avoid
   - Monitored by partner
   - Point penalty value

5. **habit_violations**
   - Logged by partner
   - Points deducted automatically
   - Optional photo proof

6. **rewards**
   - User-defined rewards
   - Point cost
   - Redeemable items

7. **reward_purchases**
   - Purchase history
   - Points spent tracking

8. **messages**
   - Partnership-scoped chat
   - Real-time delivery
   - Read receipts

9. **points_transactions**
   - Audit log of all point changes
   - References tasks, violations, purchases
   - Balance tracking

### Security Model

**Row-Level Security (RLS)** enforces:
- Users can only view their own data and partner data
- Partners can create tasks for each other
- Only partners can mark habit violations
- Complete data isolation between partnerships

---

## Key Features Implementation

### 1. Authentication Flow
```
Sign Up → Email Verification (optional) → Profile Creation
Login → JWT Token → Cookie Storage → RLS Authorization
```

### 2. Task Lifecycle
```
Create → Assign → Accept → Complete (+ Photo)
  → Partner Verify → Points Awarded → Transaction Logged
```

### 3. Habit Tracking
```
Create Habit → Partner Observes Violation
  → Log Violation (+ Photo) → Points Deducted → Transaction Logged
```

### 4. Points System
```
Task Completion: +points
Habit Violation: -points
Reward Purchase: -points
All changes logged in points_transactions table
```

### 5. Real-time Messaging
```
User A sends message → PostgreSQL insert
  → Supabase Realtime broadcast → User B receives (WebSocket)
```

---

## Security Architecture

### Multi-Layer Security

1. **Application Layer**
   - Next.js middleware validates JWT
   - Input validation with Zod schemas
   - Rate limiting on API routes

2. **Database Layer**
   - Row-Level Security (RLS) policies
   - Parameterized queries (SQL injection prevention)
   - Constraints and foreign keys

3. **Storage Layer**
   - Storage policies (user can only upload to own folder)
   - MIME type validation (images only)
   - File size limits (5MB max)

4. **Transport Layer**
   - HTTPS enforced (TLS 1.3)
   - Secure WebSocket (WSS)
   - HTTP-only cookies for refresh tokens

### Key Security Features
- JWT-based authentication (1hr access, 30d refresh)
- Row-Level Security on all tables
- CSRF protection (Next.js built-in)
- XSS prevention (React escaping + CSP headers)
- Rate limiting (100 req/min per user)
- File upload validation (type, size, virus scanning on paid tier)

---

## API Design

### RESTful Conventions

```
GET    /api/tasks          # List tasks
POST   /api/tasks          # Create task
GET    /api/tasks/:id      # Get task
PATCH  /api/tasks/:id      # Update task
DELETE /api/tasks/:id      # Delete task
POST   /api/tasks/:id/complete   # Complete task
POST   /api/tasks/:id/verify     # Verify completion
```

### Standard Response Format

**Success:**
```json
{
  "success": true,
  "data": { /* resource */ },
  "meta": { "timestamp": "...", "pagination": { } }
}
```

**Error:**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "details": { }
  }
}
```

### Authentication
All endpoints require: `Authorization: Bearer <jwt_token>`
Except public routes (landing page, login, signup)

---

## Performance Optimization

### Frontend
- Server Components for static content
- Client Components only when needed
- Image optimization (Next.js Image component)
- Code splitting (dynamic imports)
- SWR caching (5-minute stale-while-revalidate)

### Backend
- Connection pooling (Supabase pgBouncer)
- Indexed queries (all foreign keys indexed)
- Efficient pagination (limit + offset)
- Minimal data transfer (select specific columns)

### Caching Strategy
- Static pages: Build-time generation
- API routes: Stale-while-revalidate
- Database: Supabase connection pooling
- Images: Vercel CDN + Supabase Storage CDN

---

## Deployment Strategy

### Initial Setup

1. **Supabase Project**
   - Create project (2 minutes)
   - Run database migrations
   - Configure storage buckets
   - Set up authentication

2. **Vercel Deployment**
   - Connect GitHub repository
   - Add environment variables
   - Auto-deploy on git push
   - Preview deployments for branches

3. **Environment Variables**
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   SUPABASE_SERVICE_ROLE_KEY=eyJ... (server-only)
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
   ```

### Continuous Deployment

```
Developer → git push → GitHub → Vercel webhook
  → Build → Test → Deploy → Live (automatic)
```

### Database Migrations

```bash
# Create migration
npx supabase migration new feature_name

# Apply to production
npx supabase db push --project-ref xxx
```

---

## Free Tier Resource Management

### Current Limits

| Resource | Free Limit | Est. Usage (10 users) | Safety Margin |
|----------|-----------|----------------------|---------------|
| Database | 500MB | 50MB/year | 90% |
| Supabase Bandwidth | 2GB/month | 500MB/month | 75% |
| Vercel Bandwidth | 100GB/month | 1GB/month | 99% |
| File Storage | 1GB | 500MB/year | 50% |
| MAU | 50,000 | 10 | 99.98% |

### Critical Mitigation Strategies

**File Storage** (highest risk):
- Compress images to <500KB (JPEG 80% quality)
- Resize to max 1920px width
- Delete photos 30 days after task completion
- Convert to WebP format

**Database Size** (low risk):
- Archive tasks older than 1 year
- Currently estimated 50MB/year

**Supabase Inactivity** (medium risk):
- Project pauses after 1 week of no activity
- Auto-resumes in 2-3 seconds on first access
- Acceptable for personal use

---

## Scaling Path

### 10-50 Users (Still Free)
- No changes needed
- Monitor bandwidth usage
- **Cost**: $0/month

### 50-100 Users
- Upgrade to Supabase Pro: $25/month
  - 8GB database
  - 50GB bandwidth
  - No inactivity pausing
  - Better support
- **Cost**: $25/month

### 100-1,000 Users
- Add Vercel Pro: $20/month (1TB bandwidth)
- Supabase Pro: $25/month
- **Cost**: $45/month

### 1,000+ Users
- Consider dedicated hosting (Railway, Render)
- Self-hosted PostgreSQL
- Object storage (AWS S3, Backblaze B2)
- **Architecture changes required**

---

## Monitoring & Maintenance

### Weekly Tasks
- Check Vercel logs for errors
- Monitor Supabase usage (database size, bandwidth)
- Review user-reported issues

### Monthly Tasks
- Update npm dependencies (`npm update`)
- Manual database backup (download from Supabase)
- Review security logs

### Quarterly Tasks
- Security audit (RLS policies, API routes)
- Test backup restore
- Performance review (Web Vitals, API times)
- Dependency security audit (`npm audit`)

### Monitoring Tools (Free)
- **Vercel Analytics**: Page views, Web Vitals
- **Supabase Dashboard**: DB queries, API calls, storage
- **Sentry** (optional): Error tracking (5,000 events/month free)

---

## Risk Assessment

### High Risk
**File storage growth**
- Photos could exceed 1GB limit
- **Mitigation**: Aggressive compression, 30-day retention, WebP conversion

### Medium Risk
**Supabase inactivity pause**
- 1 week of inactivity causes pause
- **Mitigation**: Auto-resumes in 2-3 seconds (acceptable for personal use)

### Low Risk
- **Database size**: 500MB generous for use case
- **Bandwidth**: 2GB + 100GB exceeds needs
- **User limits**: 50,000 MAU far exceeds 10 users

---

## Project Structure

```
partner-accountability/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth route group (login, signup)
│   ├── (dashboard)/       # Protected routes (dashboard, tasks, etc.)
│   └── api/               # API routes
├── components/
│   ├── ui/                # shadcn/ui primitives
│   ├── features/          # Feature-specific components
│   └── shared/            # Reusable utilities
├── lib/
│   ├── supabase/          # Database client
│   ├── api/               # API client functions
│   ├── hooks/             # React hooks
│   ├── validations/       # Zod schemas
│   └── utils/             # Utility functions
├── supabase/
│   ├── migrations/        # Database migrations
│   └── seed.sql           # Seed data
├── docs/                  # Complete documentation
└── public/                # Static assets
```

---

## Development Timeline

### Week 1: Foundation
- Set up Supabase project
- Initialize Next.js app
- Implement authentication
- Create database schema
- Deploy to Vercel

### Week 2: Core Features
- Partnership system
- Task CRUD operations
- Habit tracking
- Points system
- Basic messaging

### Week 3: Polish & Launch
- Rewards system
- Photo uploads
- UI polish
- Testing
- Production launch

**Total**: 2-3 weeks for MVP

---

## Documentation Index

### Complete Documentation Set

1. **ARCHITECTURE.md** (this file)
   - Complete tech stack
   - System architecture
   - Deployment strategy
   - Scalability planning

2. **DATABASE_SCHEMA.md**
   - All table definitions
   - Relationships and indexes
   - RLS policies
   - Database functions

3. **SECURITY.md**
   - Authentication flow
   - Authorization (RLS)
   - API security
   - File upload security
   - Incident response

4. **API.md**
   - Complete endpoint documentation
   - Request/response formats
   - Error codes
   - Code examples

5. **PROJECT_STRUCTURE.md**
   - Folder organization
   - Naming conventions
   - Import patterns
   - Development workflow

6. **DEPLOYMENT.md**
   - Step-by-step deployment
   - Environment setup
   - Database migrations
   - Monitoring setup
   - Troubleshooting guide

---

## Quick Reference

### Essential Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Production build
npm run type-check       # TypeScript check

# Database
npx supabase migration new [name]  # Create migration
npx supabase db push              # Apply migrations

# Deployment
git push origin main     # Auto-deploys to Vercel
vercel --prod           # Manual deployment
```

### Key URLs

- **Development**: http://localhost:3000
- **Supabase Dashboard**: https://supabase.com/dashboard
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Production**: https://[your-app].vercel.app

---

## Success Criteria

### MVP Launch Checklist
- [ ] Authentication working (signup, login, logout)
- [ ] Partnership creation and management
- [ ] Task creation, completion, verification
- [ ] Habit tracking and violations
- [ ] Points system functioning
- [ ] Rewards creation and redemption
- [ ] Basic messaging working
- [ ] Photo uploads functional
- [ ] Mobile responsive
- [ ] Deployed to production
- [ ] Zero monthly cost

### Production Readiness
- [ ] RLS policies enabled and tested
- [ ] All API routes authenticated
- [ ] Input validation on all endpoints
- [ ] Rate limiting implemented
- [ ] Error handling complete
- [ ] Monitoring configured
- [ ] Backup strategy tested
- [ ] Documentation complete

---

## Support & Resources

### Documentation
- Supabase: https://supabase.com/docs
- Next.js: https://nextjs.org/docs
- Vercel: https://vercel.com/docs
- Tailwind CSS: https://tailwindcss.com/docs

### Community Help
- Supabase Discord: https://discord.supabase.com
- Next.js Discord: https://discord.gg/vercel
- Stack Overflow (tag: next.js, supabase)

---

## Conclusion

This architecture provides:

✅ **Zero monthly cost** for ~10 users
✅ **Production-ready** security and scalability
✅ **Clear scaling path** to 1,000+ users
✅ **Modern tech stack** (TypeScript, React, PostgreSQL)
✅ **Complete documentation** for all aspects
✅ **2-3 week** development timeline
✅ **Automatic deployments** via GitHub
✅ **Real-time features** (messaging, notifications)

**Ready to build. Ready to scale. Ready to launch.**

---

Document Version: 1.0
Last Updated: 2025-11-30
Author: Full-Stack Architect (Claude)
