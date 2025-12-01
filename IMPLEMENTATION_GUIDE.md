# Implementation Guide - Quick Start

Step-by-step guide to rapidly implement the Partner Accountability app UI using Next.js, Tailwind CSS, and shadcn/ui.

---

## Phase 1: Project Setup (30 minutes)

### 1. Create Next.js Project
```bash
npx create-next-app@latest partner-accountability --typescript --tailwind --app
cd partner-accountability
```

### 2. Install shadcn/ui
```bash
npx shadcn-ui@latest init
```

**Configuration prompts**:
- Style: Default
- Base color: Slate
- CSS variables: Yes

### 3. Install Essential Dependencies
```bash
# UI Components
npm install lucide-react class-variance-authority clsx tailwind-merge

# Animations
npm install framer-motion react-confetti

# Toasts
npm install sonner

# Form handling
npm install react-hook-form zod @hookform/resolvers

# Date handling
npm install date-fns
```

### 4. Install shadcn/ui Components
```bash
npx shadcn-ui@latest add button card input label textarea select dialog badge avatar tabs dropdown-menu checkbox toast progress separator
```

### 5. Configure Tailwind Theme

Edit `tailwind.config.ts`:
```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          100: '#EDE9FE',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
```

---

## Phase 2: Project Structure (15 minutes)

### Create Folder Structure
```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── signup/
│   │       └── page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx          # Sidebar layout
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── tasks/
│   │   │   └── page.tsx
│   │   ├── partners/
│   │   │   └── page.tsx
│   │   ├── habits/
│   │   │   └── page.tsx
│   │   ├── rewards/
│   │   │   └── page.tsx
│   │   └── messages/
│   │       └── page.tsx
│   └── layout.tsx
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── MobileNav.tsx
│   │   └── Header.tsx
│   ├── cards/
│   │   ├── TaskCard.tsx
│   │   ├── HabitCard.tsx
│   │   ├── RewardCard.tsx
│   │   └── PartnerCard.tsx
│   ├── modals/
│   │   ├── CreateTaskModal.tsx
│   │   ├── CreateHabitModal.tsx
│   │   └── CreateRewardModal.tsx
│   └── shared/
│       ├── EmptyState.tsx
│       ├── LoadingSpinner.tsx
│       └── AnimatedNumber.tsx
├── lib/
│   ├── utils.ts                # cn() utility
│   └── types.ts                # TypeScript types
└── hooks/
    └── useMediaQuery.ts
```

---

## Phase 3: Core Components (2 hours)

### 1. Create Layout Component

**File**: `src/components/layout/Sidebar.tsx`
```typescript
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home, Users, CheckSquare, Target, Gift, MessageSquare, Settings,
  TrendingUp
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface NavItem {
  href: string;
  icon: React.ElementType;
  label: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/partners', icon: Users, label: 'Partners' },
  { href: '/tasks', icon: CheckSquare, label: 'Tasks' },
  { href: '/habits', icon: Target, label: 'Habits' },
  { href: '/rewards', icon: Gift, label: 'Rewards' },
  { href: '/messages', icon: MessageSquare, label: 'Messages', badge: 3 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-purple-600">Accountability</h1>
      </div>

      {/* Points Widget */}
      <div className="mx-4 my-4 p-4 bg-gradient-to-br from-purple-600 to-purple-700 rounded-lg text-white">
        <div className="text-sm opacity-90 mb-1">Your Points</div>
        <div className="text-3xl font-bold">1,250</div>
        <div className="mt-2 flex items-center gap-1 text-sm opacity-90">
          <TrendingUp className="h-4 w-4" />
          <span>+320 this week</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg mb-1 transition-colors",
                isActive
                  ? "bg-purple-100 text-purple-700 font-semibold"
                  : "text-gray-700 hover:bg-gray-100"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <Badge className="bg-red-500 text-white">{item.badge}</Badge>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src="/avatar.jpg" />
            <AvatarFallback>JS</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-gray-900 truncate">
              John Smith
            </div>
          </div>
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </aside>
  );
}
```

### 2. Create Dashboard Layout

**File**: `src/app/(dashboard)/layout.tsx`
```typescript
import { Sidebar } from '@/components/layout/Sidebar';
import { MobileNav } from '@/components/layout/MobileNav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav />
      </div>

      {/* Main Content */}
      <main className="lg:ml-60 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
```

### 3. Create Task Card Component

**File**: `src/components/cards/TaskCard.tsx`
```typescript
'use client';

import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { User, Calendar, Camera } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: {
    id: string;
    title: string;
    assignedTo: string;
    dueDate: string;
    points: number;
    photoRequired: boolean;
    completed: boolean;
    overdue?: boolean;
  };
  onComplete?: () => void;
  onViewDetails?: () => void;
}

export function TaskCard({ task, onComplete, onViewDetails }: TaskCardProps) {
  return (
    <Card className={cn(
      "p-6 shadow-md hover:shadow-lg transition-all cursor-pointer",
      task.completed && "opacity-50"
    )}>
      <div className="flex items-start gap-4">
        <Checkbox
          className="mt-1 h-6 w-6"
          checked={task.completed}
          onCheckedChange={onComplete}
        />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">
            {task.title}
          </h3>
          <div className="mt-2 flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>{task.assignedTo}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span className={cn(
                task.overdue && "text-red-600 font-semibold"
              )}>
                {task.dueDate}
              </span>
            </div>
            {task.photoRequired && (
              <div className="flex items-center gap-1">
                <Camera className="h-4 w-4" />
                <span>Photo required</span>
              </div>
            )}
          </div>
        </div>
        <div className="text-right">
          {task.overdue && (
            <Badge className="bg-red-100 text-red-700 mb-2">
              Overdue
            </Badge>
          )}
          <div className="text-2xl font-bold text-purple-600">
            +{task.points}
          </div>
          <div className="text-xs text-gray-500">points</div>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={onViewDetails}
        >
          View Details
        </Button>
        <Button
          size="sm"
          onClick={onComplete}
          disabled={task.completed}
        >
          Mark Complete
        </Button>
      </div>
    </Card>
  );
}
```

### 4. Create Empty State Component

**File**: `src/components/shared/EmptyState.tsx`
```typescript
import { Button } from '@/components/ui/button';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  ctaText,
  onCtaClick,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <Icon className="w-24 h-24 text-gray-300 mb-4" />
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {title}
      </h3>
      <p className="text-sm text-gray-600 max-w-sm mb-6">
        {description}
      </p>
      {ctaText && onCtaClick && (
        <Button onClick={onCtaClick}>{ctaText}</Button>
      )}
    </div>
  );
}
```

---

## Phase 4: Build Dashboard Page (1 hour)

**File**: `src/app/(dashboard)/dashboard/page.tsx`
```typescript
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TaskCard } from '@/components/cards/TaskCard';
import { PartnerCard } from '@/components/cards/PartnerCard';
import { TrendingUp, TrendingDown, CheckSquare, Target, Users, Gift } from 'lucide-react';

export default function DashboardPage() {
  // Mock data (replace with API calls)
  const stats = {
    tasksCompleted: 24,
    activeHabits: 3,
    partners: 2,
    rewardsEarned: 5,
  };

  const upcomingTasks = [
    {
      id: '1',
      title: 'Finish project proposal',
      assignedTo: 'John Doe',
      dueDate: 'Tomorrow',
      points: 100,
      photoRequired: false,
      completed: false,
    },
    // Add more tasks...
  ];

  const recentActivity = [
    {
      id: '1',
      type: 'task',
      description: 'Task completed by John',
      points: 50,
      timestamp: '2 hours ago',
    },
    // Add more activities...
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

      {/* Points Overview */}
      <Card className="bg-gradient-to-br from-purple-600 to-purple-700 text-white shadow-xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm opacity-90 mb-1">Current Points</div>
              <div className="text-5xl font-bold">1,250</div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-2 text-lg">
                <TrendingUp className="h-5 w-5" />
                <span>+320 this week</span>
              </div>
              <div className="text-sm opacity-75 mt-1">+890 this month</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <CheckSquare className="h-8 w-8 mx-auto text-purple-600 mb-2" />
            <div className="text-3xl font-bold text-gray-900">{stats.tasksCompleted}</div>
            <div className="text-sm text-gray-600 mt-1">Tasks Completed</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Target className="h-8 w-8 mx-auto text-amber-500 mb-2" />
            <div className="text-3xl font-bold text-gray-900">{stats.activeHabits}</div>
            <div className="text-sm text-gray-600 mt-1">Active Habits</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 mx-auto text-blue-600 mb-2" />
            <div className="text-3xl font-bold text-gray-900">{stats.partners}</div>
            <div className="text-sm text-gray-600 mt-1">Partners</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <Gift className="h-8 w-8 mx-auto text-green-600 mb-2" />
            <div className="text-3xl font-bold text-gray-900">{stats.rewardsEarned}</div>
            <div className="text-sm text-gray-600 mt-1">Rewards Earned</div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Tasks & Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingTasks.map(task => (
              <TaskCard key={task.id} task={task} />
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentActivity.map(activity => (
              <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <CheckSquare className="h-5 w-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                </div>
                <div className="text-sm font-semibold text-green-600">
                  +{activity.points} pts
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

---

## Phase 5: Responsive Design (30 minutes)

### Add Mobile Navigation

**File**: `src/components/layout/MobileNav.tsx`
```typescript
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, CheckSquare, Users, Gift } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/tasks', icon: CheckSquare, label: 'Tasks' },
  { href: '/partners', icon: Users, label: 'Partners' },
  { href: '/rewards', icon: Gift, label: 'Rewards' },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 flex justify-around items-center z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-1 min-w-[64px] py-2 px-3"
          >
            <Icon className={cn(
              "h-6 w-6",
              isActive ? "text-purple-600" : "text-gray-500"
            )} />
            <span className={cn(
              "text-xs",
              isActive ? "text-purple-600 font-semibold" : "text-gray-600"
            )}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
```

---

## Phase 6: Testing & Deployment Checklist

### Pre-Launch Checklist
- [ ] All pages responsive (test on 375px, 768px, 1024px, 1440px)
- [ ] All buttons have hover/active states
- [ ] Forms validate properly
- [ ] Empty states display correctly
- [ ] Loading states implemented
- [ ] Error handling in place
- [ ] Accessibility: keyboard navigation works
- [ ] Images have alt text
- [ ] Focus states visible

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

---

## Quick Reference: Common Tasks

### Add a new page
1. Create file in `src/app/(dashboard)/[page-name]/page.tsx`
2. Add route to sidebar navigation
3. Implement page layout from PAGE_LAYOUTS.md
4. Test responsive design

### Add a new modal
1. Create component in `src/components/modals/`
2. Use Dialog component from shadcn/ui
3. Add form validation with react-hook-form + zod
4. Add success toast on submit

### Add animations
1. Install framer-motion if not already
2. Wrap component in `<motion.div>`
3. Add initial/animate/exit props
4. Reference INTERACTION_PATTERNS.md for timing

---

## Timeline Estimate

- **Day 1**: Project setup + Layout components (3-4 hours)
- **Day 2**: Dashboard + Tasks pages (4-5 hours)
- **Day 3**: Partners + Habits pages (4-5 hours)
- **Day 4**: Rewards + Messages pages (4-5 hours)
- **Day 5**: Modals + Forms + Animations (4-5 hours)
- **Day 6**: Polish + Testing + Deploy (3-4 hours)

**Total**: 22-28 hours of development time

---

This implementation guide provides a clear path from zero to deployed app in 6 days. Follow the phases sequentially, and refer to the other design documents for detailed specifications.
