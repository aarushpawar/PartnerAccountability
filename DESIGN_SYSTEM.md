# Partner Accountability App - Design System

## Design Philosophy
Clean, gamified, and motivational. The interface should feel like a friendly competition tracker rather than a productivity tool. Focus on clarity, quick interactions, and celebrating progress.

---

## Color System

### Primary Palette
```css
/* Brand & Primary Actions */
--primary-600: #7C3AED;      /* Vibrant purple - CTAs, active states */
--primary-700: #6D28D9;      /* Darker purple - hover states */
--primary-500: #8B5CF6;      /* Lighter purple - backgrounds */
--primary-100: #EDE9FE;      /* Very light purple - subtle backgrounds */

/* Secondary & Success */
--success-500: #10B981;      /* Green - completed tasks, positive points */
--success-600: #059669;      /* Darker green - hover states */
--success-100: #D1FAE5;      /* Light green - success backgrounds */

/* Warning & Habits */
--warning-500: #F59E0B;      /* Amber - habits, warnings */
--warning-600: #D97706;      /* Darker amber - hover */
--warning-100: #FEF3C7;      /* Light amber - warning backgrounds */

/* Danger & Violations */
--error-500: #EF4444;        /* Red - violations, delete actions */
--error-600: #DC2626;        /* Darker red - hover */
--error-100: #FEE2E2;        /* Light red - error backgrounds */

/* Neutral Scale */
--gray-900: #111827;         /* Primary text */
--gray-700: #374151;         /* Secondary text */
--gray-500: #6B7280;         /* Tertiary text, icons */
--gray-300: #D1D5DB;         /* Borders, dividers */
--gray-100: #F3F4F6;         /* Backgrounds, disabled states */
--gray-50: #F9FAFB;          /* Page backgrounds */
--white: #FFFFFF;            /* Cards, primary backgrounds */
```

### Semantic Colors (Tailwind equivalents)
- **Primary**: `purple-600`, `purple-700`, `purple-500`
- **Success**: `green-500`, `green-600`
- **Warning**: `amber-500`, `amber-600`
- **Error**: `red-500`, `red-600`
- **Neutral**: `gray-50` through `gray-900`

---

## Typography

### Font Stack
```css
/* Primary Font - Inter (Google Fonts - Free) */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Alternative: System Font Stack (zero load time) */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', sans-serif;
```

**Recommendation**: Use system fonts for speed, or load Inter for polish.

### Type Scale

#### Desktop
```css
/* Display - Hero sections only */
--text-display: 48px / 56px, font-weight: 700 (bold)
/* Tailwind: text-5xl font-bold leading-tight */

/* H1 - Page titles */
--text-h1: 36px / 40px, font-weight: 700
/* Tailwind: text-4xl font-bold leading-tight */

/* H2 - Section headers */
--text-h2: 24px / 32px, font-weight: 600 (semibold)
/* Tailwind: text-2xl font-semibold leading-8 */

/* H3 - Card titles, subsections */
--text-h3: 20px / 28px, font-weight: 600
/* Tailwind: text-xl font-semibold leading-7 */

/* Body Large - Important text */
--text-body-lg: 18px / 28px, font-weight: 400 (regular)
/* Tailwind: text-lg leading-7 */

/* Body - Default text */
--text-body: 16px / 24px, font-weight: 400
/* Tailwind: text-base leading-6 */

/* Body Small - Secondary text */
--text-body-sm: 14px / 20px, font-weight: 400
/* Tailwind: text-sm leading-5 */

/* Caption - Metadata, timestamps */
--text-caption: 12px / 16px, font-weight: 500 (medium)
/* Tailwind: text-xs leading-4 font-medium */
```

#### Mobile Adjustments
- Reduce Display to 36px
- Reduce H1 to 30px
- H2 stays at 24px
- Everything else remains the same

---

## Spacing System

### Base Unit: 4px
```css
/* Tailwind spacing scale (use these) */
0.5 = 2px   /* Tight icon spacing */
1 = 4px     /* Minimal spacing */
2 = 8px     /* Small spacing */
3 = 12px    /* Compact spacing */
4 = 16px    /* Default spacing - BASE UNIT */
5 = 20px    /* Comfortable spacing */
6 = 24px    /* Section spacing */
8 = 32px    /* Large section spacing */
10 = 40px   /* Major section dividers */
12 = 48px   /* Hero spacing */
16 = 64px   /* Extra large spacing */
```

### Component Spacing Guidelines
- **Card padding**: `p-6` (24px) on desktop, `p-4` (16px) on mobile
- **Section gaps**: `gap-6` (24px) between major sections
- **List item spacing**: `gap-3` (12px) between items
- **Button padding**: `px-6 py-3` (24px x 12px)
- **Input padding**: `px-4 py-2.5` (16px x 10px)
- **Page margins**: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`

---

## Component Library

### Recommended Stack
**Primary Choice**: **shadcn/ui** (React + Tailwind)
- Free, open-source, copy-paste components
- Fully customizable
- Built on Radix UI (accessibility included)
- Perfect for rapid development

**Installation**:
```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card input textarea select dialog badge avatar
```

### Icon Library
**Lucide React** (comes with shadcn/ui)
```bash
npm install lucide-react
```

**Key Icons Needed**:
- `Home` - Dashboard
- `Users` - Partners
- `CheckSquare` - Tasks
- `Target` - Habits
- `Gift` - Rewards
- `MessageSquare` - Messages
- `TrendingUp` - Points increase
- `TrendingDown` - Points decrease
- `Camera` - Photo upload
- `Plus` - Add new
- `Check` - Complete
- `X` - Close/Delete
- `Bell` - Notifications
- `Menu` - Mobile menu

---

## Border Radius System

```css
--radius-sm: 6px    /* Small elements, badges */
--radius-md: 8px    /* Default - buttons, inputs, small cards */
--radius-lg: 12px   /* Cards, modals */
--radius-xl: 16px   /* Hero sections, large cards */
--radius-full: 9999px /* Circular elements, pills */
```

**Tailwind**: `rounded-sm`, `rounded-md`, `rounded-lg`, `rounded-xl`, `rounded-full`

---

## Shadow System

```css
/* Subtle - Hover states */
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
/* Tailwind: shadow-sm */

/* Default - Cards at rest */
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
/* Tailwind: shadow-md */

/* Elevated - Active cards, modals */
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
/* Tailwind: shadow-lg */

/* Floating - Dropdowns, popovers */
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
/* Tailwind: shadow-xl */
```

---

## Responsive Breakpoints

```css
/* Tailwind default breakpoints */
sm: 640px   /* Small tablets, large phones */
md: 768px   /* Tablets */
lg: 1024px  /* Small laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large desktops */
```

### Design Strategy
- **Mobile-first**: Design for 375px width (iPhone SE)
- **Tablet breakpoint**: 768px - switch to 2-column layouts
- **Desktop breakpoint**: 1024px - introduce sidebar navigation
- **Max width**: 1280px (centered content)

---

## Animation & Transitions

### Default Timing
```css
--transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-base: 200ms cubic-bezier(0.4, 0, 0.2, 1);
--transition-slow: 300ms cubic-bezier(0.4, 0, 0.2, 1);
```

**Tailwind**: `transition-all duration-200 ease-in-out`

### Animation Targets
- Button hover: Scale 1.02, color change
- Card hover: Lift with shadow increase
- Success actions: Scale + fade in
- Points change: Number count-up animation
- Task complete: Checkmark animation + confetti (optional)

---

## Accessibility

### Minimum Standards
- **Color contrast**: 4.5:1 for text, 3:1 for UI components
- **Touch targets**: Minimum 44x44px for mobile
- **Focus states**: Visible ring on all interactive elements
- **Alt text**: All images and icons
- **ARIA labels**: All icon-only buttons

### Focus Ring
```css
focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2
```

---

## CSS Framework

### Recommended: Tailwind CSS

**Configuration** (tailwind.config.js):
```javascript
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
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
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

**Why Tailwind**:
- Fastest development speed
- Built-in responsive design
- No CSS file bloat
- Perfect with shadcn/ui
- Easy to customize

---

## Design Tokens Summary

**Quick Reference for Developers**:

```javascript
// Copy-paste this into your theme configuration
export const tokens = {
  colors: {
    brand: '#7C3AED',
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444',
  },
  spacing: {
    cardPadding: '1.5rem',
    sectionGap: '1.5rem',
    pageMargin: '1rem',
  },
  borderRadius: {
    default: '0.5rem',
    card: '0.75rem',
  },
  fontSize: {
    h1: '2.25rem',
    h2: '1.5rem',
    h3: '1.25rem',
    body: '1rem',
  },
}
```

---

## Component State Colors

### Task States
- **Pending**: Gray background (`bg-gray-100`), gray text
- **In Progress**: Purple background (`bg-purple-100`), purple text
- **Completed**: Green background (`bg-green-100`), green text
- **Overdue**: Red background (`bg-red-100`), red text

### Point Transactions
- **Gained**: Green with `TrendingUp` icon
- **Lost**: Red with `TrendingDown` icon
- **Neutral**: Gray

### Button Variants
- **Primary**: Purple background, white text
- **Secondary**: White background, purple border, purple text
- **Danger**: Red background, white text
- **Ghost**: Transparent, gray text, hover to gray background

---

## Z-Index Scale

```css
--z-base: 0
--z-dropdown: 1000
--z-sticky: 1020
--z-fixed: 1030
--z-modal-backdrop: 1040
--z-modal: 1050
--z-popover: 1060
--z-tooltip: 1070
```

**Usage**: Modals, dropdowns, notifications
