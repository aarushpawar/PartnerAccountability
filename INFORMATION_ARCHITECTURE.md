# Information Architecture & Navigation

## Site Map

```
Partner Accountability App
│
├── Public (Unauthenticated)
│   ├── Landing Page (/)
│   ├── Login (/login)
│   └── Sign Up (/signup)
│
└── App (Authenticated) (/app)
    ├── Dashboard (/app/dashboard) - DEFAULT
    ├── Partners (/app/partners)
    │   ├── Partners List
    │   ├── Add Partner Modal
    │   └── Partner Detail (/app/partners/:id)
    │       ├── Chat
    │       ├── Shared Tasks
    │       └── Shared Habits
    ├── Tasks (/app/tasks)
    │   ├── All Tasks (default view)
    │   ├── My Tasks (filter)
    │   ├── Assigned to Me (filter)
    │   ├── Create Task Modal
    │   └── Task Detail Modal
    ├── Habits (/app/habits)
    │   ├── My Habits
    │   ├── Partner Habits
    │   ├── Create Habit Modal
    │   └── Mark Violation Modal
    ├── Rewards (/app/rewards)
    │   ├── Available Rewards
    │   ├── My Rewards
    │   ├── Create Reward Modal
    │   └── Redeem Confirmation Modal
    ├── Messages (/app/messages)
    │   ├── Conversation List (mobile/tablet)
    │   └── Active Conversation
    └── Profile (/app/profile)
        ├── Personal Info
        ├── Points History
        └── Settings
```

---

## Navigation Structure

### Desktop (≥1024px)
**Left Sidebar Navigation** (fixed, always visible)

```
┌─────────────┬──────────────────────────┐
│             │                          │
│  SIDEBAR    │    MAIN CONTENT          │
│  (240px)    │                          │
│             │                          │
│             │                          │
│             │                          │
│             │                          │
└─────────────┴──────────────────────────┘
```

#### Sidebar Contents (top to bottom):
1. **App Logo/Name** (top)
2. **Points Widget** (prominent display)
3. **Navigation Links**:
   - Dashboard (Home icon)
   - Partners (Users icon)
   - Tasks (CheckSquare icon)
   - Habits (Target icon)
   - Rewards (Gift icon)
   - Messages (MessageSquare icon) + notification badge
4. **User Profile** (bottom)
   - Avatar
   - Name
   - Settings icon

### Tablet (768px - 1023px)
**Top Navigation Bar** with bottom tab bar on smaller tablets

```
┌────────────────────────────────────────┐
│  LOGO    [Nav Items]    PROFILE  NOTIF │
├────────────────────────────────────────┤
│                                        │
│         MAIN CONTENT                   │
│                                        │
│                                        │
├────────────────────────────────────────┤
│   [Home] [Tasks] [Partners] [More]    │
└────────────────────────────────────────┘
```

### Mobile (< 768px)
**Top Bar + Bottom Tab Navigation**

```
┌────────────────────────────────────────┐
│  ☰   Page Title         [Bell] [Avatar]│
├────────────────────────────────────────┤
│                                        │
│                                        │
│         MAIN CONTENT                   │
│                                        │
│                                        │
├────────────────────────────────────────┤
│ [Home] [Tasks] [Partners] [Rewards]   │
└────────────────────────────────────────┘
```

**Hamburger Menu** contains:
- Habits
- Messages
- Profile
- Settings
- Points History
- Log Out

---

## User Flows

### Flow 1: New User Onboarding
```
Landing Page
    ↓
Sign Up
    ↓
Welcome Modal (tutorial)
    ↓
Dashboard (empty state)
    ↓
"Add Your First Partner" CTA
    ↓
Add Partner Modal
    ↓
Partner Invitation Sent
    ↓
Dashboard with first partner
```

### Flow 2: Creating & Completing a Task
```
Tasks Page
    ↓
"Create Task" button
    ↓
Create Task Modal
    - Title input
    - Description (optional)
    - Point value
    - Deadline (optional)
    - Assign to partner (checkbox)
    - Requires photo proof (toggle)
    ↓
Submit → Task created
    ↓
Task appears in "My Tasks"
    ↓
Partner receives notification
    ↓
Partner completes task → uploads photo
    ↓
User receives notification
    ↓
User reviews completion → approves
    ↓
Points awarded + success animation
    ↓
Task moves to completed state
```

### Flow 3: Marking a Habit Violation
```
Habits Page (viewing partner's habit)
    ↓
"Report Violation" button on habit card
    ↓
Violation Modal
    - Date/time (defaults to now)
    - Optional note
    - Optional photo evidence
    ↓
Submit
    ↓
Notification sent to partner
    ↓
Points deducted from partner
    ↓
Violation logged in history
```

### Flow 4: Redeeming a Reward
```
Rewards Page
    ↓
Browse available rewards
    ↓
Click on reward card
    ↓
Reward Detail Modal
    - Description
    - Point cost
    - Created by
    - "Redeem" button (disabled if insufficient points)
    ↓
Confirm redemption
    ↓
Points deducted
    ↓
Notification sent to reward creator
    ↓
Success message + confetti
    ↓
Reward moves to "My Rewards"
```

### Flow 5: Messaging a Partner
```
Multiple Entry Points:
A) Partners Page → Click partner → Chat tab
B) Messages Page → Select conversation
C) Task detail → "Message [Partner]" button
    ↓
Chat Interface
    ↓
Type message
    ↓
Send
    ↓
Message appears in conversation
    ↓
Partner receives notification
    ↓
Partner replies
    ↓
Notification badge on Messages icon
```

---

## Page Hierarchy & Priority

### Tier 1 (Always Visible)
- Dashboard
- Tasks
- Partners
- Points Display

### Tier 2 (One Click Away)
- Habits
- Rewards
- Messages
- Profile

### Tier 3 (Contextual/Modal)
- Individual partner details
- Task details
- Points history
- Settings

---

## Navigation Behavior

### Active State Indicators
- **Desktop Sidebar**: Purple background (`bg-purple-100`), purple text, left border accent
- **Mobile Bottom Nav**: Purple icon color, label text purple
- **Visual weight**: Font-semibold on active items

### Notification Badges
- **Position**: Top-right of icon
- **Style**: Small red circle with white number
- **Triggers**:
  - New messages
  - Task assigned to you
  - Task completion pending approval
  - Habit violation reported
  - Reward redeemed from your rewards

### Mobile Menu Behavior
- **Hamburger opens**: Slide-in drawer from left
- **Overlay**: Semi-transparent backdrop
- **Animation**: 200ms ease-in-out
- **Close triggers**: Tap outside, select item, X button

---

## Breadcrumb Strategy

**Only on deep pages** (desktop/tablet):

```
Dashboard > Partners > John Doe
Tasks > Task Details > "Complete 10 pushups"
Rewards > My Rewards > "Movie Night"
```

**Mobile**: Back button in top-left instead of breadcrumbs

---

## Search & Filters

### Global Search (Future Enhancement)
- Not in MVP
- Later: Search bar in top navigation
- Searches: Tasks, partners, messages, rewards

### Page-Level Filters

#### Tasks Page Filters
```
[All Tasks] [My Tasks] [Assigned to Me] [Completed]
Sort by: [Newest] [Deadline] [Points]
```

#### Habits Page Filters
```
[My Habits] [Partner Habits] [All]
```

#### Rewards Page Filters
```
[Available] [My Rewards] [Redeemed]
Sort by: [Point Cost] [Newest]
```

---

## Empty States

### Dashboard Empty State
```
Illustration: Friends high-fiving
Headline: "Welcome to Partner Accountability!"
Body: "Get started by adding your first accountability partner."
CTA: [Add Partner] button
```

### Tasks Empty State
```
Illustration: Checklist
Headline: "No tasks yet"
Body: "Create a task to start holding yourself accountable."
CTA: [Create Task] button
```

### Partners Empty State
```
Illustration: Two people
Headline: "You haven't added any partners"
Body: "Add friends to start your accountability journey together."
CTA: [Add Partner] button
```

### Messages Empty State
```
Illustration: Chat bubble
Headline: "No conversations yet"
Body: "Start a conversation with one of your accountability partners."
```

### Zero Points State
```
Visual: Sad/neutral face or "0" in large text
Message: "Complete tasks to earn points!"
```

---

## Modal vs. Page Strategy

### Use Modals For:
- Creating new items (tasks, habits, rewards)
- Quick actions (mark violation, approve task)
- Confirmations (delete, redeem reward)
- Adding partners
- Task/reward details (quick view)

### Use Full Pages For:
- Dashboard overview
- Lists (tasks, partners, habits, rewards)
- Messages/chat
- Profile settings
- Individual partner view (complex, multiple tabs)

### Modal Guidelines
- **Max width**: 600px (lg breakpoint)
- **Close options**: X button + click outside + ESC key
- **Scroll**: Content scrolls inside modal if needed
- **Mobile**: Full-screen modals on mobile (< 640px)

---

## Quick Navigation Shortcuts (Future)

```
CMD/CTRL + K: Quick search
G + D: Go to dashboard
G + T: Go to tasks
G + P: Go to partners
G + M: Go to messages
N + T: New task
N + H: New habit
```

---

## Page Load Priorities

### Critical First Load (Dashboard)
1. User data (name, avatar, points)
2. Navigation structure
3. Recent activity (last 5 items)
4. Partner list (basic info)

### Lazy Load
- Full task list (load on Tasks page)
- Message history (load on Messages page)
- Points transaction history (load on demand)

### Prefetch on Hover
- Partner details when hovering partner card
- Task details when hovering task card

---

## URL Structure

```
/ - Landing page
/login - Login page
/signup - Sign up page

/app/dashboard - Main dashboard
/app/partners - Partner list
/app/partners/:partnerId - Individual partner view
/app/tasks - All tasks
/app/tasks/:taskId - Task detail (optional, can be modal)
/app/habits - Habits list
/app/rewards - Rewards list
/app/messages - Messages/chat
/app/messages/:conversationId - Specific conversation
/app/profile - User profile
/app/profile/points - Points history
```

### URL Best Practices
- Keep URLs human-readable
- Use slugs for IDs where possible
- Share-friendly (direct link to task/partner)
- Back button works as expected

---

## Accessibility Navigation

### Keyboard Navigation
- **Tab order**: Logical, left-to-right, top-to-bottom
- **Skip links**: "Skip to main content" for screen readers
- **Focus trap**: Inside modals
- **Arrow keys**: Navigate lists

### Screen Reader Landmarks
```html
<header role="banner"> - Top navigation
<nav role="navigation"> - Main menu
<main role="main"> - Page content
<aside role="complementary"> - Sidebar widgets
<footer role="contentinfo"> - Footer
```

### ARIA Live Regions
- Points updates: `aria-live="polite"`
- Notifications: `aria-live="assertive"`
- Loading states: `aria-busy="true"`

---

## Mobile-Specific Navigation

### Gestures
- **Swipe left**: Next conversation (Messages page)
- **Swipe right**: Previous conversation OR back
- **Pull to refresh**: Dashboard, task lists
- **Long press**: Context menu (future)

### Touch Targets
- Minimum 44x44px
- Generous spacing between navigation items
- Large tap areas for cards

### Bottom Navigation Order (Mobile)
```
[Home] [Tasks] [Partners] [Rewards]
      ↑ Most used features
```

**Rationale**:
- Dashboard = home base
- Tasks = primary feature
- Partners = core relationship management
- Rewards = motivation/fun factor
- Everything else in hamburger menu
