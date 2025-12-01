# Page Layouts & Wireframes

This document describes each page layout textually with ASCII wireframes and detailed component specifications.

---

## 1. Landing Page (/)

### Purpose
Introduce the app, explain core value proposition, drive sign-ups.

### Layout (Desktop)

```
┌────────────────────────────────────────────────────────────────┐
│  LOGO                    [Login]  [Sign Up]                    │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│              HERO SECTION                                      │
│                                                                │
│      Keep Each Other Accountable                              │
│      Track tasks, build habits, earn rewards with             │
│      your accountability partners                             │
│                                                                │
│              [Get Started Free] →                             │
│                                                                │
│      [Screenshot of Dashboard - centered, shadowed]           │
│                                                                │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│              HOW IT WORKS                                      │
│                                                                │
│   ┌──────────┐    ┌──────────┐    ┌──────────┐              │
│   │ Add      │    │ Create   │    │ Stay      │              │
│   │ Partners │ →  │ Tasks &  │ →  │ Account-  │              │
│   │          │    │ Habits   │    │ able      │              │
│   └──────────┘    └──────────┘    └──────────┘              │
│                                                                │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│              FEATURES                                          │
│                                                                │
│   [Icon] Task Tracking       [Icon] Habit Monitoring          │
│   Assign and complete        Track habits you want            │
│   tasks with photo proof     to avoid together                │
│                                                                │
│   [Icon] Points System       [Icon] Rewards                   │
│   Earn points for wins,      Create and redeem                │
│   lose points for slips      custom rewards                   │
│                                                                │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│          Ready to start your accountability journey?          │
│                 [Create Free Account]                         │
│                                                                │
├────────────────────────────────────────────────────────────────┤
│  FOOTER: About | Privacy | Terms | Contact                    │
└────────────────────────────────────────────────────────────────┘
```

### Design Specs

**Hero Section**:
- Background: Subtle purple gradient (`bg-gradient-to-br from-purple-50 to-white`)
- Headline: Display text (48px), font-bold, gray-900
- Subheadline: Body-lg (18px), gray-600
- CTA Button: Large primary button, purple-600, white text, shadow-lg
- Screenshot: Max width 800px, rounded-lg, shadow-2xl

**How It Works Section**:
- 3 cards in a row (desktop), stacked (mobile)
- Each card: White background, rounded-lg, shadow-md, padding-8
- Icons: 48x48px, purple-600 color
- Arrow between cards: Gray-300

**Features Grid**:
- 2x2 grid on desktop, 1 column on mobile
- Each feature: Icon + title + description
- Icons: 32x32px, purple-600

**Mobile Adjustments**:
- Stack all sections vertically
- Reduce hero text to H1 (30px)
- Full-width CTA buttons
- Hide screenshot on very small screens

---

## 2. Login Page (/login)

### Layout

```
┌────────────────────────────────────────────────────────────────┐
│                                                                │
│                         [LOGO]                                 │
│                                                                │
│              ┌─────────────────────────┐                      │
│              │                         │                      │
│              │   Welcome Back!         │                      │
│              │                         │                      │
│              │   Email                 │                      │
│              │   [________________]    │                      │
│              │                         │                      │
│              │   Password              │                      │
│              │   [________________]    │                      │
│              │                         │                      │
│              │   [ ] Remember me       │                      │
│              │                         │                      │
│              │   [  Log In  ]          │                      │
│              │                         │                      │
│              │   Forgot password?      │                      │
│              │                         │                      │
│              │   ───────  or  ───────  │                      │
│              │                         │                      │
│              │   Don't have account?   │                      │
│              │   [Sign Up]             │                      │
│              │                         │                      │
│              └─────────────────────────┘                      │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

### Design Specs

**Container**:
- Max width: 400px
- Centered vertically and horizontally
- White background, rounded-lg, shadow-xl
- Padding: 48px on desktop, 32px on mobile

**Logo**:
- Positioned above card
- Size: 64x64px or text logo
- Margin-bottom: 32px

**Form Fields**:
- Label: Text-sm, font-medium, gray-700, mb-2
- Input: Full width, border gray-300, rounded-md, px-4 py-2.5
- Focus state: Ring purple-500
- Error state: Border red-500, text-red-600 helper text

**Primary Button**:
- Full width
- Purple-600 background
- White text, font-semibold
- Padding: py-3
- Hover: purple-700, scale 1.01

**Links**:
- Text-sm, purple-600
- Hover: purple-700, underline

**Divider**:
- Gray-300 border
- "or" text in gray-500

---

## 3. Sign Up Page (/signup)

### Layout (Similar to Login with additions)

```
┌────────────────────────────────────────────────────────────────┐
│                         [LOGO]                                 │
│                                                                │
│              ┌─────────────────────────┐                      │
│              │   Create Account        │                      │
│              │                         │                      │
│              │   Full Name             │                      │
│              │   [________________]    │                      │
│              │                         │                      │
│              │   Email                 │                      │
│              │   [________________]    │                      │
│              │                         │                      │
│              │   Password              │                      │
│              │   [________________]    │                      │
│              │   Must be 8+ characters │                      │
│              │                         │                      │
│              │   Confirm Password      │                      │
│              │   [________________]    │                      │
│              │                         │                      │
│              │   [  Sign Up  ]         │                      │
│              │                         │                      │
│              │   Already have account? │                      │
│              │   [Log In]              │                      │
│              └─────────────────────────┘                      │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

### Design Specs
Same as login page, with additional fields:
- Full Name input
- Confirm Password input
- Password strength indicator (optional)
- Terms acceptance checkbox (optional for MVP)

---

## 4. Dashboard (/app/dashboard)

### Purpose
Central hub showing overview of everything: points, recent activity, quick stats, upcoming tasks.

### Layout (Desktop with Sidebar)

```
┌────────┬───────────────────────────────────────────────────────┐
│        │  Dashboard                                            │
│ SIDE   ├───────────────────────────────────────────────────────┤
│ BAR    │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│ [Nav]  │  │  POINTS OVERVIEW                                │ │
│        │  │  Current Points: 1,250                          │ │
│ Items  │  │  ─────────────────────────                      │ │
│        │  │  This Week: +320 | This Month: +890             │ │
│ [User] │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
│        │  ┌─────────────────────┐  ┌──────────────────────┐  │
│        │  │ QUICK STATS         │  │ RECENT ACTIVITY      │  │
│        │  │                     │  │                      │  │
│        │  │ Tasks Completed: 24 │  │ • Task completed by  │  │
│        │  │ Active Habits: 3    │  │   John (+50 pts)     │  │
│        │  │ Partners: 2         │  │ • Habit violated by  │  │
│        │  │ Rewards Earned: 5   │  │   you (-25 pts)      │  │
│        │  │                     │  │ • New task assigned  │  │
│        │  └─────────────────────┘  │   by Sarah           │  │
│        │                            │ • Reward redeemed    │  │
│        │  ┌─────────────────────────│   (Movie night)      │  │
│        │  │ UPCOMING TASKS        │ └──────────────────────┘  │
│        │  │                       │                           │
│        │  │ □ Finish project      │  ┌──────────────────────┐│
│        │  │   Due: Tomorrow       │  │ YOUR PARTNERS        ││
│        │  │   +100 pts            │  │                      ││
│        │  │                       │  │ [Avatar] John Doe    ││
│        │  │ □ Gym session         │  │ Points: 950          ││
│        │  │   Due: Today 6pm      │  │                      ││
│        │  │   +50 pts             │  │ [Avatar] Sarah Smith ││
│        │  │                       │  │ Points: 1,100        ││
│        │  │ [View All Tasks]      │  │                      ││
│        │  └─────────────────────┘  │ [View All Partners]  ││
│        │                            └──────────────────────┘│
└────────┴───────────────────────────────────────────────────────┘
```

### Mobile Layout

```
┌────────────────────────────────────────┐
│  ☰  Dashboard        [Bell] [Avatar]  │
├────────────────────────────────────────┤
│                                        │
│  ┌──────────────────────────────────┐ │
│  │  POINTS: 1,250                   │ │
│  │  This Week: +320                 │ │
│  └──────────────────────────────────┘ │
│                                        │
│  QUICK STATS                           │
│  ┌───────────┐ ┌───────────┐         │
│  │ Tasks: 24 │ │ Habits: 3 │         │
│  └───────────┘ └───────────┘         │
│                                        │
│  UPCOMING TASKS                        │
│  □ Finish project (Tomorrow, +100)    │
│  □ Gym session (Today 6pm, +50)       │
│  [View All]                            │
│                                        │
│  RECENT ACTIVITY                       │
│  • Task completed by John (+50)       │
│  • Habit violated (-25)               │
│  [View All]                            │
│                                        │
│  YOUR PARTNERS                         │
│  [Avatar] John Doe - 950 pts          │
│  [Avatar] Sarah Smith - 1,100 pts     │
│                                        │
├────────────────────────────────────────┤
│  [Home] [Tasks] [Partners] [Rewards]  │
└────────────────────────────────────────┘
```

### Component Specs

**Points Overview Card**:
- Gradient background: `bg-gradient-to-br from-purple-600 to-purple-700`
- White text
- Large number: text-5xl, font-bold
- Stats below: text-base, opacity-90
- Icon: TrendingUp (green) or TrendingDown (red) for weekly change

**Quick Stats Card**:
- White background, rounded-lg, shadow-md
- Padding: p-6
- Stats in 2x2 grid
- Each stat: Number (text-2xl, font-bold, purple-600) + Label (text-sm, gray-600)

**Recent Activity Card**:
- White background, rounded-lg, shadow-md
- List of items with icons
- Max 5 items, "View All" link at bottom
- Each item: Icon + description + timestamp + point change
- Timestamps: Relative (2 hours ago, Yesterday)

**Upcoming Tasks List**:
- White background, rounded-lg, shadow-md
- Checkbox + title + metadata
- Due date in red if overdue, orange if today, gray if future
- Point value in purple, aligned right

**Partners Card**:
- Avatar (48px circular) + name + points
- Hover: slight shadow increase
- Click: Navigate to partner detail

---

## 5. Partners Page (/app/partners)

### Layout (Desktop)

```
┌────────┬───────────────────────────────────────────────────────┐
│        │  Partners                              [+ Add Partner]│
│ SIDE   ├───────────────────────────────────────────────────────┤
│ BAR    │                                                       │
│        │  YOUR ACCOUNTABILITY PARTNERS (2)                     │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ [Avatar]  John Doe                              │ │
│        │  │                                    Points: 950   │ │
│        │  │ Active Tasks: 3 | Active Habits: 2              │ │
│        │  │ Last Activity: 2 hours ago                      │ │
│        │  │                                                  │ │
│        │  │ [View Details] [Send Message]                   │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ [Avatar]  Sarah Smith                           │ │
│        │  │                                  Points: 1,100   │ │
│        │  │ Active Tasks: 5 | Active Habits: 1              │ │
│        │  │ Last Activity: 1 day ago                        │ │
│        │  │                                                  │ │
│        │  │ [View Details] [Send Message]                   │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
│        │  PENDING INVITATIONS (1)                             │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ [Avatar]  Mike Johnson                          │ │
│        │  │ Invited 3 days ago                              │ │
│        │  │                                                  │ │
│        │  │ [Resend Invite] [Cancel Invitation]             │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
└────────┴───────────────────────────────────────────────────────┘
```

### Add Partner Modal

```
┌─────────────────────────────────────────┐
│  Add Accountability Partner        [X]  │
├─────────────────────────────────────────┤
│                                         │
│  Partner's Email                        │
│  [_____________________________]        │
│                                         │
│  Personal Message (optional)            │
│  [_____________________________]        │
│  [_____________________________]        │
│  [_____________________________]        │
│                                         │
│  They'll receive an invitation to       │
│  join you as accountability partners.   │
│                                         │
│           [Cancel]  [Send Invite]       │
│                                         │
└─────────────────────────────────────────┘
```

### Design Specs

**Partner Card**:
- White background, rounded-lg, shadow-md
- Padding: p-6
- Avatar: 64px, circular, aligned left
- Name: text-xl, font-semibold, gray-900
- Points: text-lg, purple-600, aligned right
- Metadata: text-sm, gray-600, icons for tasks/habits
- Buttons: Secondary style (outlined), side by side
- Hover: shadow-lg, slight lift

**Empty State** (no partners):
- Illustration: Two people icon or image
- Headline: "You haven't added any partners"
- Description: "Add friends to start your accountability journey together."
- CTA: Large primary button "Add Your First Partner"

---

## 6. Partner Detail Page (/app/partners/:id)

### Layout (Desktop with Tabs)

```
┌────────┬───────────────────────────────────────────────────────┐
│        │  ← Back to Partners                                   │
│ SIDE   ├───────────────────────────────────────────────────────┤
│ BAR    │                                                       │
│        │  [Avatar] John Doe                    Points: 950     │
│        │  Partner since March 2024                             │
│        │                                                       │
│        │  [Chat] [Shared Tasks] [Shared Habits]               │
│        │  ═════                                                │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │  CHAT MESSAGES                                  │ │
│        │  │                                                  │ │
│        │  │  John: Did you finish the project?              │ │
│        │  │  12:30 PM                                       │ │
│        │  │                                                  │ │
│        │  │               You: Working on it now!           │ │
│        │  │                                         1:45 PM │ │
│        │  │                                                  │ │
│        │  │  John: Great! Let me know when done             │ │
│        │  │  1:46 PM                                        │ │
│        │  │                                                  │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
│        │  [Type a message...]                        [Send]   │
│        │                                                       │
└────────┴───────────────────────────────────────────────────────┘
```

### Shared Tasks Tab

```
│        │  [Chat] [Shared Tasks] [Shared Habits]               │
│        │         ═════════════                                │
│        │                                                       │
│        │  TASKS WITH JOHN                                      │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ □ Finish project proposal                       │ │
│        │  │   Assigned by: You | Due: Tomorrow              │ │
│        │  │   Points: 100 | Status: Pending                 │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ ✓ Go to gym                                     │ │
│        │  │   Assigned by: John | Completed: Yesterday      │ │
│        │  │   Points: 50 | [Photo attached]                 │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
```

### Shared Habits Tab

```
│        │  [Chat] [Shared Tasks] [Shared Habits]               │
│        │                        ══════════════                │
│        │                                                       │
│        │  YOUR HABITS (John is watching)                       │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ 🚫 No junk food                                 │ │
│        │  │ Violations this week: 0                         │ │
│        │  │ Total violations: 2                             │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
│        │  JOHN'S HABITS (You're watching)                      │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ 🚫 Skip workouts                                │ │
│        │  │ Violations this week: 1                         │ │
│        │  │ [Report Violation]                              │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
```

### Design Specs

**Header Section**:
- Large avatar (96px)
- Name: text-3xl, font-bold
- Points prominently displayed
- Meta info: text-sm, gray-600

**Tab Navigation**:
- Horizontal tabs, underline on active
- Active tab: purple-600 text + border-b-2
- Inactive: gray-600, hover gray-900

**Chat Interface**:
- Messages aligned left (partner) and right (you)
- Partner messages: gray-100 background, rounded-lg
- Your messages: purple-600 background, white text, rounded-lg
- Timestamps: text-xs, gray-500
- Input: Full width, border, rounded-full, with send button

**Task/Habit Cards**:
- Same style as other pages
- Context-specific actions based on assignment

---

## 7. Tasks Page (/app/tasks)

### Layout (Desktop)

```
┌────────┬───────────────────────────────────────────────────────┐
│        │  Tasks                                [+ Create Task] │
│ SIDE   ├───────────────────────────────────────────────────────┤
│ BAR    │                                                       │
│        │  [All Tasks] [My Tasks] [Assigned to Me] [Completed] │
│        │  ═══════════                                          │
│        │                                                       │
│        │  Sort by: [Deadline ▼]                               │
│        │                                                       │
│        │  PENDING TASKS (5)                                    │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ □ Finish project proposal                       │ │
│        │  │                                                  │ │
│        │  │ Assigned to: John Doe                           │ │
│        │  │ Due: Tomorrow, 5:00 PM                          │ │
│        │  │ Points: +100                                    │ │
│        │  │ Photo required: Yes                             │ │
│        │  │                                                  │ │
│        │  │ [View Details] [Mark Complete]                  │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ □ Go to gym                        [OVERDUE]    │ │
│        │  │                                                  │ │
│        │  │ Assigned to: You                                │ │
│        │  │ Due: Yesterday, 6:00 PM                         │ │
│        │  │ Points: +50                                     │ │
│        │  │ Photo required: Yes                             │ │
│        │  │                                                  │ │
│        │  │ [View Details] [Mark Complete]                  │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
└────────┴───────────────────────────────────────────────────────┘
```

### Create Task Modal

```
┌─────────────────────────────────────────┐
│  Create New Task                   [X]  │
├─────────────────────────────────────────┤
│                                         │
│  Task Title *                           │
│  [_____________________________]        │
│                                         │
│  Description                            │
│  [_____________________________]        │
│  [_____________________________]        │
│                                         │
│  Point Value *                          │
│  [______]  (e.g., 50, 100)             │
│                                         │
│  Deadline                               │
│  [________] [__:__]                    │
│   Date       Time                       │
│                                         │
│  □ Assign to partner                    │
│    [Select partner ▼]                   │
│                                         │
│  □ Require photo proof                  │
│                                         │
│           [Cancel]  [Create Task]       │
│                                         │
└─────────────────────────────────────────┘
```

### Mark Complete Modal (with photo)

```
┌─────────────────────────────────────────┐
│  Complete Task                     [X]  │
├─────────────────────────────────────────┤
│                                         │
│  Task: Finish project proposal          │
│  Points: +100                            │
│                                         │
│  Upload Photo Proof *                   │
│  ┌───────────────────────────────────┐ │
│  │                                   │ │
│  │    [Camera Icon]                  │ │
│  │    Click or drag to upload        │ │
│  │                                   │ │
│  └───────────────────────────────────┘ │
│                                         │
│  Notes (optional)                       │
│  [_____________________________]        │
│  [_____________________________]        │
│                                         │
│           [Cancel]  [Complete Task]     │
│                                         │
└─────────────────────────────────────────┘
```

### Design Specs

**Task Card**:
- White background, rounded-lg, shadow-md
- Padding: p-6
- Checkbox: Large (24px), purple when checked
- Title: text-lg, font-semibold, gray-900
- Metadata: Icons + text-sm, gray-600
- Point value: text-lg, font-bold, purple-600
- Overdue badge: Red background, white text, rounded-full, text-xs
- Buttons: Secondary style

**Filter Tabs**:
- Same style as Partner detail tabs
- Count badges optional (e.g., "My Tasks (5)")

**Empty State**:
- Illustration: Checklist
- "No tasks yet"
- "Create a task to start holding yourself accountable."
- [Create Task] button

---

## 8. Habits Page (/app/habits)

### Layout (Desktop)

```
┌────────┬───────────────────────────────────────────────────────┐
│        │  Habits                               [+ Create Habit]│
│ SIDE   ├───────────────────────────────────────────────────────┤
│ BAR    │                                                       │
│        │  [My Habits] [Partner Habits] [All]                  │
│        │  ════════════                                         │
│        │                                                       │
│        │  YOUR HABITS (3)                                      │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ 🚫 No junk food                                 │ │
│        │  │                                                  │ │
│        │  │ Point penalty: -25 per violation                │ │
│        │  │ Watched by: John Doe, Sarah Smith               │ │
│        │  │                                                  │ │
│        │  │ This week: 0 violations                         │ │
│        │  │ Total: 2 violations                             │ │
│        │  │                                                  │ │
│        │  │ [View History] [Edit]                           │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ 🚫 Skip workouts                                │ │
│        │  │                                                  │ │
│        │  │ Point penalty: -50 per violation                │ │
│        │  │ Watched by: John Doe                            │ │
│        │  │                                                  │ │
│        │  │ This week: 1 violation                          │ │
│        │  │ Total: 5 violations                             │ │
│        │  │                                                  │ │
│        │  │ [View History] [Edit]                           │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
└────────┴───────────────────────────────────────────────────────┘
```

### Partner Habits View

```
│        │  [My Habits] [Partner Habits] [All]                  │
│        │              ════════════════                         │
│        │                                                       │
│        │  JOHN DOE'S HABITS (2)                                │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ 🚫 Late night snacking                          │ │
│        │  │                                                  │ │
│        │  │ Point penalty: -30 per violation                │ │
│        │  │                                                  │ │
│        │  │ This week: 0 violations                         │ │
│        │  │ Total: 3 violations                             │ │
│        │  │                                                  │ │
│        │  │ [Report Violation] [View History]               │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
```

### Create Habit Modal

```
┌─────────────────────────────────────────┐
│  Create New Habit                  [X]  │
├─────────────────────────────────────────┤
│                                         │
│  What habit do you want to avoid?       │
│  [_____________________________]        │
│  (e.g., "No junk food", "Skip gym")    │
│                                         │
│  Description (optional)                 │
│  [_____________________________]        │
│  [_____________________________]        │
│                                         │
│  Point Penalty per Violation *          │
│  [______]  (e.g., 25, 50)              │
│                                         │
│  Who can report violations?             │
│  ☑ John Doe                             │
│  ☑ Sarah Smith                          │
│                                         │
│           [Cancel]  [Create Habit]      │
│                                         │
└─────────────────────────────────────────┘
```

### Report Violation Modal

```
┌─────────────────────────────────────────┐
│  Report Violation                  [X]  │
├─────────────────────────────────────────┤
│                                         │
│  Habit: No junk food                    │
│  Partner: John Doe                      │
│  Penalty: -25 points                    │
│                                         │
│  When did this occur?                   │
│  [________] [__:__]                    │
│   Date       Time                       │
│                                         │
│  Notes (optional)                       │
│  [_____________________________]        │
│  [_____________________________]        │
│                                         │
│  Add Photo Evidence (optional)          │
│  [Click to upload]                      │
│                                         │
│  ⚠️ This will deduct 25 points from     │
│     John and notify them.               │
│                                         │
│           [Cancel]  [Report]            │
│                                         │
└─────────────────────────────────────────┘
```

### Design Specs

**Habit Card**:
- Warning color scheme: Amber/orange accents
- Emoji/icon at the start
- Point penalty: Red text, font-bold
- Violation count: Large number if > 0
- "Watched by" list: Avatars + names
- Buttons: Secondary for view, Warning for report

**Violation Indicator**:
- Badge showing weekly violations
- Green (0), yellow (1-2), red (3+)

---

## 9. Rewards Page (/app/rewards)

### Layout (Desktop)

```
┌────────┬───────────────────────────────────────────────────────┐
│        │  Rewards                             [+ Create Reward]│
│ SIDE   ├───────────────────────────────────────────────────────┤
│ BAR    │                                                       │
│        │  [Available] [My Rewards] [Redeemed]                 │
│        │  ════════════                                         │
│        │                                                       │
│        │  Your Current Points: 1,250                           │
│        │                                                       │
│        │  AVAILABLE REWARDS (4)                                │
│        │                                                       │
│        │  ┌──────────────┐  ┌──────────────┐  ┌─────────────┐│
│        │  │ 🎬 Movie     │  │ 🍕 Pizza     │  │ 🎮 Gaming   ││
│        │  │    Night     │  │    Party     │  │    Session  ││
│        │  │              │  │              │  │             ││
│        │  │ 500 points   │  │ 300 points   │  │ 200 points  ││
│        │  │              │  │              │  │             ││
│        │  │ Created by   │  │ Created by   │  │ Created by  ││
│        │  │ John Doe     │  │ You          │  │ Sarah       ││
│        │  │              │  │              │  │             ││
│        │  │  [Redeem]    │  │ [Redeemed]   │  │  [Redeem]   ││
│        │  └──────────────┘  └──────────────┘  └─────────────┘│
│        │                                                       │
│        │  ┌──────────────┐                                    │
│        │  │ 🏖️ Day Off   │                                    │
│        │  │              │                                    │
│        │  │ 1,500 points │                                    │
│        │  │              │                                    │
│        │  │ Created by   │                                    │
│        │  │ John Doe     │                                    │
│        │  │              │                                    │
│        │  │ [Insufficient│                                    │
│        │  │   Points]    │  (Button disabled)                │
│        │  └──────────────┘                                    │
│        │                                                       │
└────────┴───────────────────────────────────────────────────────┘
```

### Create Reward Modal

```
┌─────────────────────────────────────────┐
│  Create New Reward                 [X]  │
├─────────────────────────────────────────┤
│                                         │
│  Reward Name *                          │
│  [_____________________________]        │
│  (e.g., "Movie night", "Pizza party")  │
│                                         │
│  Description                            │
│  [_____________________________]        │
│  [_____________________________]        │
│                                         │
│  Point Cost *                           │
│  [______]  (e.g., 500)                 │
│                                         │
│  Emoji/Icon (optional)                  │
│  [🎬]  [Click to change]                │
│                                         │
│  Who can redeem this?                   │
│  ○ Only me                              │
│  ● My accountability partners           │
│  ○ Specific partners:                   │
│    □ John Doe                           │
│    □ Sarah Smith                        │
│                                         │
│           [Cancel]  [Create Reward]     │
│                                         │
└─────────────────────────────────────────┘
```

### Redeem Confirmation Modal

```
┌─────────────────────────────────────────┐
│  Redeem Reward                     [X]  │
├─────────────────────────────────────────┤
│                                         │
│  ┌───────────────────────────────────┐ │
│  │          🎬                       │ │
│  │      Movie Night                  │ │
│  └───────────────────────────────────┘ │
│                                         │
│  Point Cost: 500                        │
│  Your Current Points: 1,250             │
│  After Redemption: 750                  │
│                                         │
│  Created by: John Doe                   │
│                                         │
│  ℹ️ John will be notified when you      │
│     redeem this reward.                 │
│                                         │
│           [Cancel]  [Redeem Now]        │
│                                         │
└─────────────────────────────────────────┘
```

### Success Animation (After Redemption)

```
┌─────────────────────────────────────────┐
│                                         │
│              ✨ 🎉 ✨                  │
│                                         │
│          Reward Redeemed!               │
│                                         │
│            🎬 Movie Night               │
│                                         │
│        -500 points                      │
│        New balance: 750                 │
│                                         │
│     John has been notified!             │
│                                         │
│              [Done]                     │
│                                         │
└─────────────────────────────────────────┘
```

### Design Specs

**Reward Card**:
- White background, rounded-lg, shadow-md
- Aspect ratio: 3:4 (portrait card)
- Large emoji/icon at top (64px)
- Title: text-lg, font-semibold, centered
- Point cost: text-2xl, font-bold, purple-600, centered
- "Created by": text-sm, gray-600
- Redeem button: Full width within card, primary style
- Disabled state: Gray background, cursor not-allowed
- Hover: shadow-lg, slight lift

**Points Display**:
- Sticky at top on scroll
- Large, bold number
- Green if high, amber if medium, red if low

**Grid Layout**:
- 3 columns on desktop (lg breakpoint)
- 2 columns on tablet (md breakpoint)
- 1 column on mobile
- Gap: gap-6

---

## 10. Messages Page (/app/messages)

### Layout (Desktop - Split View)

```
┌────────┬─────────────────┬─────────────────────────────────────┐
│        │ CONVERSATIONS   │                                     │
│ SIDE   │                 │  John Doe                           │
│ BAR    │ ┌─────────────┐ │  ─────────────────────────────────  │
│        │ │ [Avatar]    │ │                                     │
│        │ │ John Doe    │ │  John: Did you finish the project?  │
│        │ │ Hey! Did... │ │  Yesterday, 12:30 PM                │
│        │ │ 2h ago      │ │                                     │
│        │ └─────────────┘ │                      You: Working   │
│        │                 │                      on it now!      │
│        │ ┌─────────────┐ │                      Yesterday, 1:45│
│        │ │ [Avatar]    │ │                                     │
│        │ │ Sarah Smith │ │  John: Great! Let me know when done │
│        │ │ Thanks for..│ │  Yesterday, 1:46 PM                 │
│        │ │ 1d ago      │ │                                     │
│        │ └─────────────┘ │                 You: Just finished! │
│        │                 │                      2 hours ago     │
│        │                 │                                     │
│        │                 │  [Type a message...]        [Send]  │
│        │                 │                                     │
└────────┴─────────────────┴─────────────────────────────────────┘
```

### Mobile Layout (Conversation List)

```
┌────────────────────────────────────────┐
│  ← Messages                            │
├────────────────────────────────────────┤
│                                        │
│  ┌──────────────────────────────────┐ │
│  │ [Avatar] John Doe         2h ago │ │
│  │ Hey! Did you finish the project? │ │
│  └──────────────────────────────────┘ │
│                                        │
│  ┌──────────────────────────────────┐ │
│  │ [Avatar] Sarah Smith      1d ago │ │
│  │ Thanks for helping!              │ │
│  └──────────────────────────────────┘ │
│                                        │
├────────────────────────────────────────┤
│  [Home] [Tasks] [Partners] [Rewards]  │
└────────────────────────────────────────┘
```

### Mobile Layout (Active Conversation)

```
┌────────────────────────────────────────┐
│  ← John Doe                    [...]   │
├────────────────────────────────────────┤
│                                        │
│  John: Did you finish the project?    │
│  Yesterday, 12:30 PM                  │
│                                        │
│             You: Working on it now!   │
│             Yesterday, 1:45 PM        │
│                                        │
│  John: Great! Let me know when done   │
│  Yesterday, 1:46 PM                   │
│                                        │
│                  You: Just finished!  │
│                  2 hours ago          │
│                                        │
│                                        │
├────────────────────────────────────────┤
│  [Type a message...]           [Send] │
└────────────────────────────────────────┘
```

### Design Specs

**Conversation List Item**:
- White background, border-b gray-200
- Padding: p-4
- Avatar: 48px, circular
- Name: font-semibold, gray-900
- Preview: text-sm, gray-600, truncate
- Timestamp: text-xs, gray-500
- Unread indicator: Blue dot, purple-600
- Hover: bg-gray-50

**Message Bubble**:
- Partner messages: Left-aligned, gray-100 background, gray-900 text
- Your messages: Right-aligned, purple-600 background, white text
- Border radius: rounded-2xl (20px)
- Padding: px-4 py-2
- Max width: 70% of container
- Timestamp below bubble: text-xs, gray-500

**Input Area**:
- Fixed at bottom
- Border-t gray-200
- Input: rounded-full, border gray-300, px-4 py-2
- Send button: Icon button, purple-600, circular

**Empty State**:
- "No conversations yet"
- "Start a conversation with one of your accountability partners."

---

## 11. Profile Page (/app/profile)

### Layout (Desktop)

```
┌────────┬───────────────────────────────────────────────────────┐
│        │  Profile                                              │
│ SIDE   ├───────────────────────────────────────────────────────┤
│ BAR    │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │           [Large Avatar - 128px]                │ │
│        │  │                                                  │ │
│        │  │              John Smith                         │ │
│        │  │          john@example.com                       │ │
│        │  │                                                  │ │
│        │  │          [Change Photo]                         │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
│        │  PERSONAL INFORMATION                                 │
│        │                                                       │
│        │  ┌─────────────────────────────────────────────────┐ │
│        │  │ Full Name                                       │ │
│        │  │ [________________________]                      │ │
│        │  │                                                  │ │
│        │  │ Email                                           │ │
│        │  │ [________________________]                      │ │
│        │  │                                                  │ │
│        │  │          [Save Changes]                         │ │
│        │  └─────────────────────────────────────────────────┘ │
│        │                                                       │
│        │  POINTS HISTORY                                       │
│        │                                                       │
│        │  Current Points: 1,250                                │
│        │  [View Full History]                                  │
│        │                                                       │
│        │  Recent Transactions:                                 │
│        │  • +100  Task completed (2 hours ago)                │
│        │  • -25   Habit violation (Yesterday)                 │
│        │  • +50   Task completed (2 days ago)                 │
│        │                                                       │
│        │  ACCOUNT                                              │
│        │                                                       │
│        │  [Change Password]                                    │
│        │  [Notification Settings]                             │
│        │  [Log Out]                                           │
│        │                                                       │
└────────┴───────────────────────────────────────────────────────┘
```

### Points History Modal

```
┌─────────────────────────────────────────┐
│  Points History                    [X]  │
├─────────────────────────────────────────┤
│                                         │
│  Current Balance: 1,250 points          │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ +100  Task: Finish project        │ │
│  │       2 hours ago                 │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ -25   Habit: No junk food         │ │
│  │       Yesterday, 8:30 PM          │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ +50   Task: Gym session           │ │
│  │       2 days ago                  │ │
│  └───────────────────────────────────┘ │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ -500  Reward: Movie Night         │ │
│  │       3 days ago                  │ │
│  └───────────────────────────────────┘ │
│                                         │
│            [Load More]                  │
│                                         │
└─────────────────────────────────────────┘
```

### Design Specs

**Profile Header**:
- Centered layout
- Large avatar with hover state to change
- Name: text-3xl, font-bold
- Email: text-lg, gray-600

**Form Sections**:
- White background cards
- Rounded-lg, shadow-md
- Padding: p-6
- Input fields: Same as auth pages

**Points History Items**:
- List layout
- Positive changes: Green color with TrendingUp icon
- Negative changes: Red color with TrendingDown icon
- Neutral (0): Gray
- Description: text-sm
- Timestamp: text-xs, gray-500

---

## Responsive Breakpoint Summary

### Mobile (< 640px)
- Single column layouts
- Bottom tab navigation
- Full-screen modals
- Stacked cards
- Hamburger menu for secondary nav

### Tablet (640px - 1023px)
- 2-column grids where appropriate
- Top bar navigation
- May include bottom tabs
- Modals at max-width with backdrop

### Desktop (≥ 1024px)
- Fixed left sidebar (240px)
- Multi-column grids (up to 3)
- Split views (e.g., Messages)
- Centered modals (max 600px)

---

This completes the detailed page layouts. Each page is designed for rapid implementation using shadcn/ui components and Tailwind CSS, with clear mobile-responsive strategies.
