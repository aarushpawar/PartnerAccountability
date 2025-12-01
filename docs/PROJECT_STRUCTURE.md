# Project Structure

## Complete Directory Layout

```
partner-accountability/
├── .github/
│   └── workflows/
│       └── ci.yml                    # GitHub Actions workflow (optional)
│
├── app/                              # Next.js 14+ App Router
│   ├── (auth)/                       # Auth route group (public)
│   │   ├── layout.tsx               # Auth layout (centered, minimal)
│   │   ├── login/
│   │   │   └── page.tsx             # Login page
│   │   ├── signup/
│   │   │   └── page.tsx             # Signup page
│   │   ├── forgot-password/
│   │   │   └── page.tsx             # Password reset request
│   │   └── reset-password/
│   │       └── page.tsx             # Password reset form
│   │
│   ├── (dashboard)/                  # Protected route group
│   │   ├── layout.tsx               # Dashboard layout (sidebar, header)
│   │   ├── dashboard/
│   │   │   └── page.tsx             # Main dashboard/overview
│   │   ├── partners/
│   │   │   ├── page.tsx             # Partner list & requests
│   │   │   └── [id]/
│   │   │       └── page.tsx         # Partner detail view
│   │   ├── tasks/
│   │   │   ├── page.tsx             # Task list
│   │   │   ├── new/
│   │   │   │   └── page.tsx         # Create task
│   │   │   └── [id]/
│   │   │       └── page.tsx         # Task detail/edit
│   │   ├── habits/
│   │   │   ├── page.tsx             # Habit list
│   │   │   ├── new/
│   │   │   │   └── page.tsx         # Create habit
│   │   │   └── [id]/
│   │   │       └── page.tsx         # Habit detail/edit
│   │   ├── rewards/
│   │   │   ├── page.tsx             # Rewards catalog
│   │   │   ├── new/
│   │   │   │   └── page.tsx         # Create reward
│   │   │   └── [id]/
│   │   │       └── page.tsx         # Reward detail/edit
│   │   ├── messages/
│   │   │   ├── page.tsx             # Message list
│   │   │   └── [partnershipId]/
│   │   │       └── page.tsx         # Conversation view
│   │   └── profile/
│   │       └── page.tsx             # User profile & settings
│   │
│   ├── api/                          # API Routes (Next.js serverless functions)
│   │   ├── auth/
│   │   │   ├── session/
│   │   │   │   └── route.ts         # GET current session
│   │   │   └── profile/
│   │   │       └── route.ts         # PATCH update profile
│   │   ├── users/
│   │   │   ├── [id]/
│   │   │   │   └── route.ts         # GET user by ID
│   │   │   ├── search/
│   │   │   │   └── route.ts         # GET search users
│   │   │   └── export/
│   │   │       └── route.ts         # GET export user data (GDPR)
│   │   ├── partnerships/
│   │   │   ├── route.ts             # GET list, POST create request
│   │   │   └── [id]/
│   │   │       ├── route.ts         # GET, DELETE
│   │   │       └── accept/
│   │   │           └── route.ts     # POST accept request
│   │   ├── tasks/
│   │   │   ├── route.ts             # GET list, POST create
│   │   │   └── [id]/
│   │   │       ├── route.ts         # GET, PATCH, DELETE
│   │   │       ├── complete/
│   │   │       │   └── route.ts     # POST mark complete
│   │   │       └── verify/
│   │   │           └── route.ts     # POST verify completion
│   │   ├── habits/
│   │   │   ├── route.ts             # GET, POST
│   │   │   ├── [id]/
│   │   │   │   └── route.ts         # GET, PATCH, DELETE
│   │   │   └── violations/
│   │   │       └── route.ts         # POST log violation
│   │   ├── rewards/
│   │   │   ├── route.ts             # GET, POST
│   │   │   └── [id]/
│   │   │       ├── route.ts         # GET, PATCH, DELETE
│   │   │       └── redeem/
│   │   │           └── route.ts     # POST redeem reward
│   │   ├── messages/
│   │   │   ├── route.ts             # POST send message
│   │   │   ├── [partnershipId]/
│   │   │   │   └── route.ts         # GET conversation history
│   │   │   └── read/
│   │   │       └── route.ts         # POST mark as read
│   │   ├── points/
│   │   │   ├── balance/
│   │   │   │   └── route.ts         # GET current balance
│   │   │   └── history/
│   │   │       └── route.ts         # GET transaction history
│   │   └── storage/
│   │       └── upload-url/
│   │           └── route.ts         # POST generate presigned upload URL
│   │
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Landing page (public)
│   ├── error.tsx                     # Global error handler
│   ├── loading.tsx                   # Global loading state
│   └── not-found.tsx                 # 404 page
│
├── components/                       # React components
│   ├── ui/                          # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── dialog.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── toast.tsx
│   │   ├── skeleton.tsx
│   │   └── ...                      # Other UI primitives
│   │
│   ├── layout/                      # Layout components
│   │   ├── header.tsx               # Dashboard header
│   │   ├── sidebar.tsx              # Dashboard sidebar
│   │   ├── navigation.tsx           # Navigation menu
│   │   └── footer.tsx               # Footer
│   │
│   ├── features/                    # Feature-specific components
│   │   ├── auth/
│   │   │   ├── login-form.tsx
│   │   │   ├── signup-form.tsx
│   │   │   └── password-reset-form.tsx
│   │   ├── tasks/
│   │   │   ├── task-list.tsx
│   │   │   ├── task-card.tsx
│   │   │   ├── task-form.tsx
│   │   │   ├── task-detail.tsx
│   │   │   └── task-photo-upload.tsx
│   │   ├── habits/
│   │   │   ├── habit-list.tsx
│   │   │   ├── habit-card.tsx
│   │   │   ├── habit-form.tsx
│   │   │   └── violation-form.tsx
│   │   ├── rewards/
│   │   │   ├── reward-list.tsx
│   │   │   ├── reward-card.tsx
│   │   │   ├── reward-form.tsx
│   │   │   └── redeem-dialog.tsx
│   │   ├── partnerships/
│   │   │   ├── partnership-list.tsx
│   │   │   ├── partnership-card.tsx
│   │   │   ├── partner-search.tsx
│   │   │   └── partnership-request.tsx
│   │   ├── messaging/
│   │   │   ├── conversation-list.tsx
│   │   │   ├── message-thread.tsx
│   │   │   ├── message-bubble.tsx
│   │   │   └── message-input.tsx
│   │   └── points/
│   │       ├── points-display.tsx
│   │       ├── points-history.tsx
│   │       └── transaction-item.tsx
│   │
│   └── shared/                      # Shared utility components
│       ├── loading-spinner.tsx
│       ├── error-message.tsx
│       ├── empty-state.tsx
│       ├── confirmation-dialog.tsx
│       ├── image-upload.tsx
│       └── date-picker.tsx
│
├── lib/                             # Core library code
│   ├── supabase/
│   │   ├── client.ts               # Client-side Supabase client
│   │   ├── server.ts               # Server-side Supabase client
│   │   ├── middleware.ts           # Supabase middleware for auth
│   │   └── types.ts                # Database types (generated)
│   │
│   ├── api/                        # API client utilities
│   │   ├── client.ts               # Base API client
│   │   ├── tasks.ts                # Task API functions
│   │   ├── habits.ts               # Habit API functions
│   │   ├── rewards.ts              # Reward API functions
│   │   ├── partnerships.ts         # Partnership API functions
│   │   ├── messages.ts             # Message API functions
│   │   └── points.ts               # Points API functions
│   │
│   ├── auth/
│   │   ├── middleware.ts           # Auth middleware for API routes
│   │   ├── session.ts              # Session management utilities
│   │   └── permissions.ts          # Permission checking functions
│   │
│   ├── validations/                # Zod validation schemas
│   │   ├── task.ts                 # Task validation schemas
│   │   ├── habit.ts                # Habit validation schemas
│   │   ├── reward.ts               # Reward validation schemas
│   │   ├── partnership.ts          # Partnership validation schemas
│   │   ├── message.ts              # Message validation schemas
│   │   └── user.ts                 # User validation schemas
│   │
│   ├── hooks/                      # Custom React hooks
│   │   ├── use-auth.ts             # Auth hook
│   │   ├── use-tasks.ts            # Tasks data hook
│   │   ├── use-habits.ts           # Habits data hook
│   │   ├── use-rewards.ts          # Rewards data hook
│   │   ├── use-partnerships.ts     # Partnerships data hook
│   │   ├── use-messages.ts         # Messages data hook
│   │   ├── use-points.ts           # Points data hook
│   │   └── use-realtime.ts         # Realtime subscription hook
│   │
│   ├── utils/                      # Utility functions
│   │   ├── date.ts                 # Date formatting utilities
│   │   ├── points.ts               # Points calculation utilities
│   │   ├── file.ts                 # File handling utilities
│   │   ├── format.ts               # General formatting utilities
│   │   └── cn.ts                   # Tailwind cn utility
│   │
│   ├── security/
│   │   ├── rate-limit.ts           # Rate limiting implementation
│   │   ├── audit-log.ts            # Security audit logging
│   │   └── file-validation.ts      # File upload validation
│   │
│   └── constants/
│       ├── routes.ts               # App route constants
│       ├── status.ts               # Status enums and constants
│       └── config.ts               # App configuration
│
├── supabase/                       # Supabase configuration
│   ├── migrations/
│   │   ├── 20250101000000_initial_schema.sql
│   │   ├── 20250102000000_add_indexes.sql
│   │   └── ...                     # Additional migrations
│   ├── seed.sql                    # Development seed data
│   └── config.toml                 # Supabase CLI configuration
│
├── public/                         # Static assets
│   ├── images/
│   │   ├── logo.svg
│   │   ├── placeholder-avatar.png
│   │   └── og-image.png           # Open Graph image
│   ├── icons/
│   │   └── ...                    # App icons
│   └── robots.txt
│
├── docs/                           # Documentation
│   ├── ARCHITECTURE.md             # System architecture (this file)
│   ├── DATABASE_SCHEMA.md          # Database schema documentation
│   ├── SECURITY.md                 # Security documentation
│   ├── API.md                      # API documentation
│   └── DEPLOYMENT.md               # Deployment guide
│
├── tests/                          # Test files (optional for MVP)
│   ├── unit/
│   │   └── utils/
│   ├── integration/
│   │   └── api/
│   └── e2e/
│       └── flows/
│
├── .env.example                    # Environment variables template
├── .env.local                      # Local environment (gitignored)
├── .gitignore
├── .eslintrc.json                  # ESLint configuration
├── .prettierrc                     # Prettier configuration
├── middleware.ts                   # Next.js middleware (auth)
├── next.config.js                  # Next.js configuration
├── tailwind.config.ts              # Tailwind CSS configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies
├── package-lock.json
└── README.md                       # Project README
```

## Key Directories Explained

### `/app` - Next.js App Router
- Uses route groups `(auth)` and `(dashboard)` for layout separation
- Each route is a folder with `page.tsx`
- API routes in `/app/api` follow REST conventions

### `/components` - React Components
- **ui/**: Primitive components from shadcn/ui (copy-paste, no npm package)
- **layout/**: Page layout components (header, sidebar, footer)
- **features/**: Domain-specific components organized by feature
- **shared/**: Reusable components used across features

### `/lib` - Core Library
- **supabase/**: Database and auth client setup
- **api/**: Type-safe API client functions
- **validations/**: Zod schemas for runtime validation
- **hooks/**: Custom React hooks for data fetching
- **utils/**: Pure utility functions
- **security/**: Security-related utilities

### `/supabase` - Database
- **migrations/**: SQL migration files (version controlled)
- **seed.sql**: Development seed data
- **config.toml**: Supabase CLI configuration

## File Naming Conventions

### Components
- React components: `kebab-case.tsx` (e.g., `task-card.tsx`)
- Use `.tsx` for components, `.ts` for utilities
- Component names in PascalCase (e.g., `TaskCard`)

### API Routes
- All routes: `route.ts` (Next.js convention)
- Folder structure defines URL path

### Utilities & Hooks
- Utilities: `kebab-case.ts` (e.g., `date-utils.ts`)
- Hooks: `use-hook-name.ts` (e.g., `use-tasks.ts`)

### Database
- Migrations: `YYYYMMDDHHMMSS_description.sql`
- Always include timestamp for ordering

## Environment Variables

### `.env.example` (Committed to Git)
```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Optional: Analytics, Error Tracking
# NEXT_PUBLIC_SENTRY_DSN=
# NEXT_PUBLIC_POSTHOG_KEY=
```

### `.env.local` (Local Development, Gitignored)
Copy `.env.example` to `.env.local` and fill in actual values.

## Import Paths

Use TypeScript path aliases for clean imports:

```typescript
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"],
      "@/components/*": ["./components/*"],
      "@/lib/*": ["./lib/*"],
      "@/app/*": ["./app/*"]
    }
  }
}
```

**Example Usage:**
```typescript
import { Button } from '@/components/ui/button';
import { createTask } from '@/lib/api/tasks';
import { useAuth } from '@/lib/hooks/use-auth';
```

## Code Organization Patterns

### Feature-Based Organization
Each feature has its own folder with related components:

```
components/features/tasks/
├── task-list.tsx          # List view
├── task-card.tsx          # Individual card
├── task-form.tsx          # Create/edit form
├── task-detail.tsx        # Detail view
└── task-photo-upload.tsx  # Photo upload component
```

### API Client Pattern
Centralized API functions for type safety:

```typescript
// lib/api/tasks.ts
export async function getTasks(filter?: TaskFilter) {
  const response = await fetch('/api/tasks?' + new URLSearchParams(filter));
  return response.json();
}

export async function createTask(data: CreateTaskInput) {
  const response = await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return response.json();
}
```

### Hook Pattern
Custom hooks encapsulate data fetching logic:

```typescript
// lib/hooks/use-tasks.ts
import useSWR from 'swr';
import { getTasks } from '@/lib/api/tasks';

export function useTasks(filter?: TaskFilter) {
  const { data, error, mutate } = useSWR(
    ['/api/tasks', filter],
    () => getTasks(filter)
  );

  return {
    tasks: data?.data ?? [],
    isLoading: !error && !data,
    isError: error,
    refresh: mutate
  };
}
```

## Development Scripts

Add these to `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "type-check": "tsc --noEmit",
    "db:migration": "supabase migration new",
    "db:push": "supabase db push",
    "db:reset": "supabase db reset",
    "db:seed": "supabase db reset --db-only && psql -f supabase/seed.sql",
    "test": "vitest",
    "test:e2e": "playwright test"
  }
}
```

## Git Workflow

### Branch Strategy
```
main                    # Production branch
├── feature/task-crud   # Feature branches
├── feature/messaging   # Feature branches
└── fix/auth-bug       # Bug fix branches
```

### Commit Message Convention
```
feat: add task creation form
fix: resolve points calculation bug
docs: update API documentation
style: format code with prettier
refactor: simplify task validation logic
test: add tests for partnership API
chore: update dependencies
```

## Build Output

### Next.js Build
```
.next/                  # Build output (gitignored)
├── static/            # Static assets
├── server/            # Server functions
└── cache/             # Build cache
```

### Production Build Size Targets
- First Load JS: < 100KB
- Total JS: < 500KB
- Images: Optimized to WebP, < 200KB each

## Scaffolding Commands

### Create New Feature
```bash
# Example: Create new "analytics" feature
mkdir -p components/features/analytics
mkdir -p app/(dashboard)/analytics
mkdir -p lib/api
touch components/features/analytics/analytics-dashboard.tsx
touch app/(dashboard)/analytics/page.tsx
touch lib/api/analytics.ts
```

### Create New API Route
```bash
# Example: Create /api/stats endpoint
mkdir -p app/api/stats
touch app/api/stats/route.ts
```

### Create New Database Migration
```bash
npx supabase migration new add_analytics_table
# Edit the generated SQL file in supabase/migrations/
```

## VS Code Workspace Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true
}
```

## Recommended VS Code Extensions

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript Error Translator
- GitLens
- Supabase (official extension)

---

Document Version: 1.0
Last Updated: 2025-11-30
Author: Full-Stack Architect (Claude)
