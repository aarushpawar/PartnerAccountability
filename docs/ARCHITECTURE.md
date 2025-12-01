# Partner Accountability System - Architecture Document

## Executive Summary

This document describes the complete system architecture for the Partner Accountability web application, designed for personal use (~10 users), zero budget constraints, and rapid implementation using the JavaScript/TypeScript ecosystem.

## 1. Technology Stack

### 1.1 Frontend

**Framework: Next.js 14+ (App Router)**

**Justification:**
- Full-stack framework reduces complexity (API routes built-in)
- Excellent TypeScript support out of the box
- Server-side rendering for better performance
- Static generation options reduce hosting costs
- Easy deployment to Vercel (free tier: unlimited personal projects)
- Built-in optimizations (image optimization, code splitting)
- Rapid development with React ecosystem

**UI Library: Tailwind CSS + shadcn/ui**

**Justification:**
- Tailwind: Utility-first, no runtime cost, fast development
- shadcn/ui: Copy-paste components, no dependency bloat
- Minimal bundle size impact
- Professional UI with minimal effort
- Highly customizable

**State Management: React Context + SWR**

**Justification:**
- Context API sufficient for small user base
- SWR for data fetching, caching, and revalidation
- No additional dependencies needed for complex state management
- Built-in optimistic updates for better UX

### 1.2 Backend

**Approach: Next.js API Routes (Serverless Functions)**

**Justification:**
- Zero additional infrastructure needed
- Automatic scaling (though not needed for 10 users)
- Free on Vercel (100GB bandwidth/month, 100 hours execution time)
- Reduced complexity - no separate backend to maintain
- Cold start acceptable for low-traffic personal use
- Built-in API route organization

**Alternative Considered:** Express.js on free tier hosting (Render.com, Railway.app)
**Rejected because:** Additional deployment complexity, separate codebase management

### 1.3 Database

**Primary Choice: PostgreSQL on Supabase**

**Justification:**
- Free tier: 500MB database, 2GB file storage, 50,000 monthly active users
- Excellent PostgreSQL support with real-time subscriptions
- Built-in authentication (Supabase Auth)
- Row-level security (RLS) for data isolation
- Built-in file storage for photos
- RESTful API and real-time subscriptions
- Can use directly from Next.js

**Alternative Considered:** MongoDB Atlas, Firebase
**Why PostgreSQL:** Better for relational data (partnerships, tasks, points transactions), stronger consistency guarantees, more mature free tier

### 1.4 Authentication

**Strategy: Supabase Auth**

**Justification:**
- Integrated with database
- Email/password authentication built-in
- JWT token management
- Row-level security integration
- Free tier sufficient for 10 users
- OAuth providers available if needed later
- Session management included

**Alternative Considered:** NextAuth.js
**Rejected because:** Supabase provides integrated solution with database

### 1.5 File Storage

**Solution: Supabase Storage**

**Justification:**
- Included in Supabase free tier (2GB)
- Sufficient for task proof photos with ~10 users
- Built-in image transformation
- Integrated with authentication
- CDN distribution included
- Automatic thumbnail generation

**Storage Strategy:**
- Max image size: 5MB per upload
- Resize on upload to 1920px max dimension
- Compress to WebP format for bandwidth savings
- Estimated capacity: ~400 photos at 5MB each (generous for 10 users)

### 1.6 Real-time Features

**Solution: Supabase Realtime**

**Justification:**
- Built into Supabase
- WebSocket-based real-time subscriptions
- Perfect for messaging feature
- No additional service needed
- Updates on task/habit changes for partners

### 1.7 Hosting & Deployment

**Frontend/API: Vercel**

**Justification:**
- Free tier perfect for personal projects
- Native Next.js integration
- Automatic deployments from Git
- Edge network for fast global access
- Zero configuration needed
- Preview deployments for testing
- Environment variable management

**Database/Storage/Auth: Supabase**

**Justification:**
- Comprehensive free tier
- All backend services in one platform
- Reduces complexity

**Free Tier Limits:**
- Vercel: Unlimited personal projects, 100GB bandwidth/month
- Supabase: 500MB database, 2GB storage, 50,000 MAU
- Well within requirements for 10 users

## 2. System Architecture

### 2.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT BROWSER                       │
│  ┌───────────────────────────────────────────────────────┐  │
│  │           Next.js Frontend (React App)                │  │
│  │  - Pages (App Router)                                 │  │
│  │  - Components (shadcn/ui + custom)                    │  │
│  │  - State Management (Context + SWR)                   │  │
│  │  - Client-side routing                                │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↕ HTTPS
┌─────────────────────────────────────────────────────────────┐
│                    VERCEL PLATFORM (Edge)                    │
│  ┌───────────────────────────────────────────────────────┐  │
│  │         Next.js API Routes (Serverless)               │  │
│  │  /api/auth/*          - Authentication helpers        │  │
│  │  /api/users/*         - User management               │  │
│  │  /api/partnerships/*  - Partnership operations        │  │
│  │  /api/tasks/*         - Task CRUD operations          │  │
│  │  /api/habits/*        - Habit tracking                │  │
│  │  /api/rewards/*       - Reward management             │  │
│  │  /api/messages/*      - Messaging operations          │  │
│  │  /api/points/*        - Points transactions           │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↕ HTTPS/WSS
┌─────────────────────────────────────────────────────────────┐
│                    SUPABASE PLATFORM                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Supabase   │  │  PostgreSQL  │  │   Supabase   │      │
│  │     Auth     │  │   Database   │  │   Storage    │      │
│  │              │  │              │  │              │      │
│  │ - JWT tokens │  │ - User data  │  │ - Task photos│      │
│  │ - Sessions   │  │ - Tasks      │  │ - Thumbnails │      │
│  │ - User mgmt  │  │ - Habits     │  │ - CDN cache  │      │
│  │              │  │ - Messages   │  │              │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌────────────────────────────────────────────────────┐     │
│  │           Supabase Realtime (WebSocket)            │     │
│  │  - Message notifications                           │     │
│  │  - Task status updates                             │     │
│  │  - Points updates                                  │     │
│  └────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

### 2.2 Component Breakdown

#### Frontend Components

```
app/
├── (auth)/
│   ├── login/
│   └── signup/
├── (dashboard)/
│   ├── dashboard/          # Main dashboard
│   ├── partners/           # Partner management
│   ├── tasks/              # Task list & creation
│   ├── habits/             # Habit tracking
│   ├── rewards/            # Rewards catalog
│   ├── messages/           # Chat interface
│   └── profile/            # User profile & points
├── api/                    # API routes (see below)
└── components/
    ├── ui/                 # shadcn/ui components
    ├── layout/             # Layout components
    ├── features/           # Feature-specific components
    │   ├── tasks/
    │   ├── habits/
    │   ├── rewards/
    │   ├── messaging/
    │   └── partnerships/
    └── shared/             # Shared utility components
```

#### API Routes Structure

```
app/api/
├── auth/
│   ├── session/            # Get current session
│   └── profile/            # Update profile
├── users/
│   ├── [id]/              # Get user by ID
│   └── search/            # Search users for partnerships
├── partnerships/
│   ├── route.ts           # GET (list), POST (create request)
│   ├── [id]/              # GET, DELETE
│   └── [id]/accept/       # POST (accept request)
├── tasks/
│   ├── route.ts           # GET (list), POST (create)
│   ├── [id]/              # GET, PATCH, DELETE
│   ├── [id]/complete/     # POST (mark complete)
│   └── [id]/verify/       # POST (partner verification)
├── habits/
│   ├── route.ts           # GET, POST
│   ├── [id]/              # GET, PATCH, DELETE
│   └── violations/        # POST (log violation)
├── rewards/
│   ├── route.ts           # GET, POST
│   ├── [id]/              # GET, PATCH, DELETE
│   └── [id]/purchase/     # POST (purchase reward)
├── messages/
│   ├── route.ts           # GET (conversations), POST (send)
│   ├── [partnershipId]/   # GET (conversation history)
│   └── read/              # POST (mark as read)
└── points/
    ├── balance/           # GET (current balance)
    └── history/           # GET (transaction history)
```

### 2.3 Data Flow

#### Task Creation & Completion Flow

```
1. User A creates task for User B
   Browser → POST /api/tasks
   API validates, inserts to DB
   DB triggers realtime notification to User B

2. User B views task
   Browser subscribes to Supabase realtime
   Receives task notification
   Fetches task details via SWR

3. User B completes task (with photo)
   Browser → Upload photo to Supabase Storage
   Storage returns URL
   Browser → POST /api/tasks/[id]/complete { photoUrl }
   API updates task status to 'pending_verification'
   Realtime notification to User A

4. User A verifies completion
   Browser → POST /api/tasks/[id]/verify
   API:
     - Updates task status to 'completed'
     - Creates points transaction (+points to User B)
     - Updates User B balance
   Realtime updates both users
```

#### Messaging Flow

```
1. Real-time subscription
   Browser connects to Supabase Realtime
   Subscribes to messages for active partnership

2. Send message
   Browser → POST /api/messages
   API inserts message to DB
   DB triggers realtime broadcast
   Partner receives message instantly

3. Read receipts
   Browser → POST /api/messages/read
   Updates last_read_at timestamp
   Partner sees read status
```

### 2.4 State Management Strategy

#### Global State (React Context)

- User session/profile
- Current points balance
- Active partnership
- Unread message count

#### Server State (SWR)

- Tasks list (with revalidation)
- Habits list
- Rewards catalog
- Message history
- Points transaction history

#### Local State (useState)

- Form inputs
- UI state (modals, dropdowns)
- Temporary data

#### Real-time Updates (Supabase Subscriptions)

- New messages
- Task status changes
- Points updates
- Partnership requests

## 3. API Design Principles

### 3.1 RESTful Conventions

- Use standard HTTP methods (GET, POST, PATCH, DELETE)
- Resource-based URLs
- Consistent response formats
- Proper status codes

### 3.2 Response Format

```typescript
// Success response
{
  success: true,
  data: {...},
  meta?: {
    pagination?: {...},
    timestamp: string
  }
}

// Error response
{
  success: false,
  error: {
    code: string,
    message: string,
    details?: any
  }
}
```

### 3.3 Authentication

- All API routes require valid Supabase JWT (except public endpoints)
- Token passed in Authorization header: `Bearer <token>`
- Middleware validates token and extracts user ID
- User ID used for authorization checks

### 3.4 Rate Limiting

For free tier protection:
- 100 requests per minute per user
- Implemented via simple in-memory counter
- Returns 429 Too Many Requests if exceeded

## 4. Performance Optimizations

### 4.1 Frontend

- Static generation for public pages
- Dynamic imports for heavy components
- Image optimization via Next.js Image component
- SWR caching reduces API calls
- Optimistic updates for better UX

### 4.2 Backend

- Database connection pooling (Supabase handles this)
- Indexed queries (see database schema)
- Efficient pagination
- Minimal data transfer (select only needed columns)

### 4.3 Caching Strategy

- SWR cache: 5 minutes for most data
- Image cache: Browser cache + CDN (Supabase Storage)
- Static pages: Cached at edge (Vercel)

## 5. Scalability Considerations

While designed for 10 users, the architecture can scale:

### Current Limits
- Supabase free tier: 500MB DB, handles thousands of users
- Vercel free tier: 100GB bandwidth/month
- Estimated usage: ~1GB/month for 10 active users

### Future Scaling Path
1. **10-100 users:** Stay on free tiers, monitor usage
2. **100-1000 users:** Upgrade Supabase to $25/month (8GB DB, 100GB storage)
3. **1000+ users:** Consider dedicated PostgreSQL, paid Vercel plan
4. **Architecture changes needed:** None until 10,000+ users

The serverless architecture automatically scales compute, database is the only bottleneck.

## 6. Development Workflow

### 6.1 Local Development

```bash
# Environment setup
1. Clone repository
2. npm install
3. Copy .env.example to .env.local
4. Add Supabase credentials
5. npm run dev (starts Next.js on localhost:3000)
```

### 6.2 Database Migrations

- Use Supabase migrations (SQL files)
- Version controlled in `/supabase/migrations`
- Applied automatically on Supabase dashboard
- Can be automated with Supabase CLI

### 6.3 Testing Strategy

- Unit tests: Vitest for utilities and hooks
- Integration tests: Playwright for critical flows
- Manual testing for small user base acceptable
- No CI/CD testing initially (keep it simple)

## 7. Monitoring & Observability

### 7.1 Built-in Tools

- Vercel Analytics (free): Page views, Web Vitals
- Supabase Dashboard: Database queries, storage usage
- Browser console: Client-side errors
- Next.js logging: Server-side errors

### 7.2 Error Tracking

For free tier:
- Console.error for development
- Optional: Sentry free tier (5,000 events/month)

### 7.3 Metrics to Monitor

- Vercel bandwidth usage (stay under 100GB)
- Supabase database size (stay under 500MB)
- Storage usage (stay under 2GB)
- Error rates in Vercel logs

## 8. Cost Analysis

### Current Setup (Free Forever)
- Frontend/API hosting: $0 (Vercel free tier)
- Database/Storage/Auth: $0 (Supabase free tier)
- Domain: $0 (use Vercel subdomain) or $12/year (custom domain)
- Total: $0-12/year

### If Scaling Needed
- 100 users: Still free
- 1,000 users: ~$25/month (Supabase Pro)
- 10,000 users: ~$100/month (Supabase + Vercel Pro)

## 9. Technology Alternatives Considered

| Category | Chosen | Alternative | Why Not Chosen |
|----------|---------|-------------|----------------|
| Frontend Framework | Next.js | Vite + React | Next.js provides API routes, better DX |
| Backend | Next.js API | Express.js | Additional deployment complexity |
| Database | PostgreSQL (Supabase) | MongoDB Atlas | Relational data model fits better |
| Auth | Supabase Auth | NextAuth.js | Integrated with database |
| Hosting | Vercel | Netlify | Better Next.js integration |
| Storage | Supabase Storage | Cloudinary | Integrated solution, simpler |
| Realtime | Supabase Realtime | Socket.io | No additional server needed |

## 10. Project Structure

```
partner-accountability/
├── .github/
│   └── workflows/
│       └── deploy.yml           # GitHub Actions for CI/CD
├── app/                         # Next.js app directory
│   ├── (auth)/                  # Auth pages layout
│   ├── (dashboard)/             # Protected pages layout
│   ├── api/                     # API routes
│   └── components/              # React components
├── lib/
│   ├── supabase/
│   │   ├── client.ts           # Supabase client
│   │   ├── server.ts           # Server-side Supabase
│   │   └── types.ts            # Database types
│   ├── utils/                  # Utility functions
│   ├── hooks/                  # Custom React hooks
│   └── validations/            # Zod schemas for validation
├── supabase/
│   ├── migrations/             # Database migrations
│   └── seed.sql                # Seed data for development
├── public/                     # Static assets
├── docs/                       # Documentation
├── .env.example                # Environment variables template
├── .env.local                  # Local environment (gitignored)
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── package.json                # Dependencies
```

## Next Steps

1. Set up Supabase project
2. Create database schema (see DATABASE_SCHEMA.md)
3. Initialize Next.js project
4. Implement authentication flow
5. Build core features incrementally
6. Deploy to Vercel
7. Test with initial users

---

Document Version: 1.0
Last Updated: 2025-11-30
Author: Full-Stack Architect (Claude)
