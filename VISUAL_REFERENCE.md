# Visual Reference Guide

Quick visual reference for colors, typography, spacing, and component examples.

---

## Color Palette

### Primary Purple
```
████████  #7C3AED  Primary 600 (Main CTAs, active states)
████████  #6D28D9  Primary 700 (Hover states)
████████  #8B5CF6  Primary 500 (Backgrounds, lighter accents)
████████  #EDE9FE  Primary 100 (Subtle backgrounds)
```

### Success Green
```
████████  #10B981  Success 500 (Completed tasks, positive points)
████████  #059669  Success 600 (Hover states)
████████  #D1FAE5  Success 100 (Success backgrounds)
```

### Warning Amber
```
████████  #F59E0B  Warning 500 (Habits, warnings)
████████  #D97706  Warning 600 (Hover states)
████████  #FEF3C7  Warning 100 (Warning backgrounds)
```

### Error Red
```
████████  #EF4444  Error 500 (Violations, delete actions)
████████  #DC2626  Error 600 (Hover states)
████████  #FEE2E2  Error 100 (Error backgrounds)
```

### Neutral Grays
```
████████  #111827  Gray 900 (Primary text)
████████  #374151  Gray 700 (Secondary text)
████████  #6B7280  Gray 500 (Tertiary text, icons)
████████  #D1D5DB  Gray 300 (Borders, dividers)
████████  #F3F4F6  Gray 100 (Backgrounds, disabled)
████████  #F9FAFB  Gray 50 (Page backgrounds)
████████  #FFFFFF  White (Cards, primary backgrounds)
```

---

## Typography Scale

### Desktop
```
Display (48px/56px bold)
THE QUICK BROWN FOX

H1 (36px/40px bold)
The Quick Brown Fox

H2 (24px/32px semibold)
The Quick Brown Fox Jumps

H3 (20px/28px semibold)
The Quick Brown Fox Jumps Over

Body Large (18px/28px regular)
The Quick Brown Fox Jumps Over The Lazy Dog

Body (16px/24px regular)
The Quick Brown Fox Jumps Over The Lazy Dog And More

Body Small (14px/20px regular)
The Quick Brown Fox Jumps Over The Lazy Dog And More Text Here

Caption (12px/16px medium)
THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG - METADATA TEXT
```

### Mobile Adjustments
- Display → 36px
- H1 → 30px
- H2 → 24px (same)
- Everything else remains the same

---

## Spacing Scale

```
2px   ▏ (0.5)  Tight icon spacing
4px   ▏ (1)    Minimal spacing
8px   ▏ (2)    Small spacing
12px  ▏ (3)    Compact spacing
16px  ▏ (4)    Default spacing - BASE UNIT
20px  ▏ (5)    Comfortable spacing
24px  ▏ (6)    Section spacing
32px  ▏ (8)    Large section spacing
40px  ▏ (10)   Major section dividers
48px  ▏ (12)   Hero spacing
64px  ▏ (16)   Extra large spacing
```

---

## Button Styles

### Primary Button
```
┌───────────────────┐
│   Create Task     │  Purple background, white text
└───────────────────┘  Hover: darker purple, shadow grows
```
**Classes**: `bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md font-semibold shadow-sm hover:shadow-md transition-all`

### Secondary Button
```
┌───────────────────┐
│      Cancel       │  White background, purple border
└───────────────────┘  Hover: purple background tint
```
**Classes**: `border-2 border-purple-600 text-purple-600 hover:bg-purple-50 px-6 py-3 rounded-md font-semibold transition-all`

### Danger Button
```
┌───────────────────┐
│      Delete       │  Red background, white text
└───────────────────┘  Hover: darker red
```
**Classes**: `bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-md font-semibold transition-all`

### Ghost Button
```
┌───────────────────┐
│   View Details    │  Transparent, gray text
└───────────────────┘  Hover: gray background
```
**Classes**: `text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-6 py-3 rounded-md transition-all`

---

## Card Examples

### Task Card
```
┌─────────────────────────────────────────────────┐
│  ☐  Finish project proposal          +100      │
│                                       points    │
│     👤 John Doe  📅 Tomorrow  📷 Photo required │
│                                                 │
│     [View Details]  [Mark Complete]            │
└─────────────────────────────────────────────────┘
```
**Padding**: `p-6`
**Shadow**: `shadow-md hover:shadow-lg`
**Hover**: Lift 4px with `hover:-translate-y-1`

### Habit Card
```
┌─────────────────────────────────────────────────┐
│  🚫 No junk food                    [0 this week]│
│                                                 │
│  -25 points per violation                      │
│  👤👤 Watched by John Doe, Sarah Smith         │
│                                                 │
│  [View History]  [Edit]                         │
└─────────────────────────────────────────────────┘
```
**Left border**: `border-l-4 border-amber-500`
**Badge colors**: Green (0), Yellow (1-2), Red (3+)

### Reward Card
```
┌─────────────────┐
│                 │
│      🎬         │
│  Movie Night    │
│                 │
│      500        │
│     points      │
│                 │
│ Created by John │
│                 │
│    [Redeem]     │
│                 │
└─────────────────┘
```
**Aspect ratio**: 3:4 (portrait)
**Text alignment**: Center
**Hover**: `hover:shadow-xl hover:-translate-y-1`

### Partner Card
```
┌─────────────────────────────────────────────────┐
│  👤  John Doe                           950     │
│                                         points  │
│      ✓ 3 tasks  ⦿ 2 habits                     │
│      Last active: 2 hours ago                   │
│                                                 │
│      [View Details]  [💬 Message]              │
└─────────────────────────────────────────────────┘
```

---

## Input Fields

### Text Input
```
Label Text
┌─────────────────────────────────────┐
│ Enter task title...                 │
└─────────────────────────────────────┘
```
**Height**: `h-10` (40px)
**Padding**: `px-4 py-2.5`
**Border**: `border-gray-300 rounded-md`
**Focus**: `focus:ring-2 focus:ring-purple-500`

### Textarea
```
Description
┌─────────────────────────────────────┐
│ Add details...                      │
│                                     │
│                                     │
│                                     │
└─────────────────────────────────────┘
```
**Rows**: 4 minimum
**Resize**: `resize-none`

### Checkbox
```
☐ Require photo proof
☑ Assign to partner
```
**Size**: `h-6 w-6` (24x24px for easy tapping)
**Checked color**: Purple

---

## Badges

### Status Badges
```
┌─────────┐  ┌─────────────┐  ┌───────────┐  ┌─────────┐
│ Pending │  │ In Progress │  │ Completed │  │ Overdue │
└─────────┘  └─────────────┘  └───────────┘  └─────────┘
   Gray          Purple           Green          Red
```

### Point Change Indicators
```
↗ +100   (Green with TrendingUp icon)
↘ -25    (Red with TrendingDown icon)
```

### Notification Badge
```
🔔³  (Red circle with white number on bell icon)
```

---

## Navigation

### Desktop Sidebar (240px wide)
```
┌────────────────────┐
│  Accountability    │ ← Logo
├────────────────────┤
│  ┌──────────────┐ │
│  │ Your Points  │ │ ← Points widget (purple gradient)
│  │    1,250     │ │
│  │ ↗ +320 week  │ │
│  └──────────────┘ │
├────────────────────┤
│  🏠 Dashboard      │ ← Active (purple bg)
│  👥 Partners       │
│  ☑️ Tasks          │
│  🎯 Habits         │
│  🎁 Rewards        │
│  💬 Messages   ③  │ ← Badge
├────────────────────┤
│  👤 John Smith     │ ← User profile
│     ⚙️              │
└────────────────────┘
```

### Mobile Bottom Navigation
```
┌────────────────────────────────────┐
│  🏠      ☑️      👥      🎁        │
│  Home    Tasks  Partners Rewards   │
└────────────────────────────────────┘
```
**Height**: 64px
**Active state**: Purple icon and text

---

## Modal Layouts

### Standard Modal (Desktop)
```
┌─────────────────────────────────────┐
│  Create New Task                [X] │
├─────────────────────────────────────┤
│                                     │
│  Task Title *                       │
│  [_____________________________]    │
│                                     │
│  Description                        │
│  [_____________________________]    │
│  [_____________________________]    │
│                                     │
│  Point Value *                      │
│  [_________]                        │
│                                     │
│  ☐ Assign to partner                │
│  ☐ Require photo proof              │
│                                     │
│           [Cancel]  [Create Task]   │
│                                     │
└─────────────────────────────────────┘
```
**Max width**: 600px
**Backdrop**: Semi-transparent black
**Border radius**: `rounded-lg`

### Mobile Modal (Full Screen)
```
┌────────────────────────────────────┐
│  Create Task                   [X] │
├────────────────────────────────────┤
│                                    │
│  [Full screen height content]      │
│                                    │
│                                    │
│                                    │
│                                    │
│                                    │
│                                    │
│                                    │
├────────────────────────────────────┤
│           [Cancel]  [Create Task]  │
└────────────────────────────────────┘
```
**Slides up from bottom**

---

## Empty States

```
        ┌──────┐
        │ Icon │  (Large, gray)
        └──────┘

     No tasks yet

Create a task to start
holding yourself accountable.

    [Create Task]
```
**Icon size**: 96px (w-24 h-24)
**Icon color**: Gray 300
**Text**: Center aligned
**Max width**: 500px

---

## Loading States

### Skeleton Card
```
┌─────────────────────────────────────┐
│  ▮  ▮▮▮▮▮▮▮▮▮▮▮▮          ▮▮▮     │
│     ▮▮▮▮▮▮▮▮▮                      │
│                                     │
└─────────────────────────────────────┘
```
**Animation**: Subtle pulse
**Color**: Gray 200

### Spinner
```
     ⟳  (Rotating purple circle)
```
**Size**: 32px (h-8 w-8)
**Color**: Purple 600

---

## Animation Timings

```
Button Hover:    150ms  ━━━━━━━━━━━━━━━━━━━━━━━
Card Hover:      200ms  ━━━━━━━━━━━━━━━━━━━━━━━━━━
Modal Open:      250ms  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Page Transition: 300ms  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Success Confetti: 800ms ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## Icon Reference

Using Lucide React:

```
Home           - Dashboard
Users          - Partners
CheckSquare    - Tasks
Target         - Habits (bullseye)
Gift           - Rewards
MessageSquare  - Messages
Bell           - Notifications
Settings       - Settings
TrendingUp     - Points increase
TrendingDown   - Points decrease
Camera         - Photo upload
Plus           - Add new
Check          - Complete
X              - Close/Delete
Calendar       - Due date
User           - Assigned person
Menu           - Mobile menu
```

---

## Responsive Breakpoints

```
Mobile       Tablet        Desktop       Large Desktop
< 640px      640-1023px    1024-1279px   ≥ 1280px

[────────]   [──────────]  [──────────────────]  [─────────────────────]
 1 column     2 columns     3 columns + sidebar    3 columns + sidebar
 Bottom nav   Top + bottom  Sidebar only          Sidebar only
 Full-width   60% width     80% centered          1280px max centered
```

---

## Component State Examples

### Button States
```
Default:   [  Create Task  ]
Hover:     [  Create Task  ]  ← Darker, shadow grows
Active:    [  Create Task  ]  ← Pressed down
Loading:   [  ⟳ Creating... ]  ← Spinner, disabled
Disabled:  [  Create Task  ]  ← Grayed out
```

### Input States
```
Default:   [________________]
Focus:     [________________]  ← Purple ring
Error:     [________________]  ← Red border + shake
           ⚠ This field is required
Success:   [________________]  ← Green border
           ✓ Looks good
```

---

## Grid Layouts

### 3-Column Grid (Desktop)
```
┌────────┐  ┌────────┐  ┌────────┐
│ Card 1 │  │ Card 2 │  │ Card 3 │
└────────┘  └────────┘  └────────┘
┌────────┐  ┌────────┐  ┌────────┐
│ Card 4 │  │ Card 5 │  │ Card 6 │
└────────┘  └────────┘  └────────┘
```
**Classes**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`

### 2-Column Split
```
┌─────────────────┐  ┌──────────┐
│   Main (2/3)    │  │ Side 1/3 │
│                 │  │          │
│                 │  │          │
│                 │  │          │
└─────────────────┘  └──────────┘
```
**Classes**: `grid lg:grid-cols-3 gap-6`
- Main: `lg:col-span-2`
- Sidebar: `lg:col-span-1`

---

## Quick Copy-Paste Classes

### Commonly Used Combinations

**Primary CTA Button**:
```
bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md font-semibold shadow-sm hover:shadow-md transition-all duration-150
```

**Card**:
```
bg-white rounded-lg shadow-md hover:shadow-lg p-6 transition-all duration-200
```

**Page Container**:
```
max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8
```

**Flex Between**:
```
flex items-center justify-between
```

**Form Field**:
```
w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent
```

---

## Pro Tips

1. **Consistent Spacing**: Always use multiples of 4px (Tailwind scale)
2. **Shadow Depth**: Use shadow-md for cards, shadow-lg for elevated states
3. **Hover States**: Always include hover states for interactive elements
4. **Loading States**: Show skeletons while loading data
5. **Empty States**: Never show an empty screen - always guide users
6. **Mobile First**: Design for mobile, enhance for desktop
7. **Touch Targets**: Minimum 44x44px for mobile buttons
8. **Color Contrast**: Ensure 4.5:1 ratio for text
9. **Animation Speed**: 150-250ms for most UI transitions
10. **Icons**: Use 16px (h-4 w-4) for inline, 20px (h-5 w-5) for standalone

---

This visual reference provides quick lookup for all design decisions. Pin it to your second monitor while coding!
