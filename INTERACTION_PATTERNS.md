# Interaction Patterns & Micro-animations

Detailed specifications for user interactions, animations, and behavioral patterns to create a delightful user experience.

---

## Animation Principles

### Timing
- **Fast**: 150ms - Small UI changes (hover states, button clicks)
- **Medium**: 200-250ms - Modal open/close, transitions
- **Slow**: 300-400ms - Page transitions, complex animations

### Easing Functions
```css
/* Default easing (use for most things) */
transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);

/* Ease out (elements entering) */
transition-timing-function: cubic-bezier(0, 0, 0.2, 1);

/* Ease in (elements exiting) */
transition-timing-function: cubic-bezier(0.4, 0, 1, 1);

/* Spring (playful interactions) */
transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);
```

---

## 1. Button Interactions

### Primary Button
```tsx
// Hover effect
className="transition-all duration-150 hover:bg-purple-700 hover:shadow-md hover:scale-[1.02]"

// Active/Click effect
className="active:scale-[0.98] active:shadow-sm"

// Loading state
<Button disabled className="cursor-not-allowed opacity-60">
  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
  Loading...
</Button>
```

**Animation Sequence**:
1. Default state
2. Hover: Background darkens, shadow grows, slight scale up (150ms)
3. Click: Scale down briefly (100ms)
4. Release: Return to hover state
5. Loading: Button disabled, spinner appears with fade-in

---

## 2. Card Interactions

### Task Card Hover
```tsx
className="
  transition-all duration-200
  hover:shadow-lg
  hover:-translate-y-1
  cursor-pointer
"
```

**Animation Sequence**:
1. Default: shadow-md
2. Hover: shadow-lg + lift 4px upward (200ms)
3. Click: Navigate or open modal

### Checkbox Animation
```tsx
// Custom checkbox animation
<Checkbox
  className="
    transition-all duration-200
    data-[state=checked]:bg-purple-600
    data-[state=checked]:scale-110
  "
/>
```

**Animation Sequence**:
1. Unchecked: Gray border, empty
2. Click: Slight scale up, background fills purple (200ms)
3. Checkmark appears with slide-in animation (150ms)
4. Checked: Purple background, white checkmark

---

## 3. Modal/Dialog Animations

### Modal Open
```tsx
<Dialog>
  <DialogContent className="
    animate-in fade-in-0 zoom-in-95
    duration-200
  ">
    {/* Content */}
  </DialogContent>
</Dialog>
```

**Animation Sequence**:
1. Backdrop fades in (200ms)
2. Modal scales from 95% to 100% while fading in (200ms)
3. Content renders

### Modal Close
```tsx
className="
  animate-out fade-out-0 zoom-out-95
  duration-150
"
```

**Animation Sequence**:
1. Modal scales to 95% while fading out (150ms)
2. Backdrop fades out (150ms)
3. Modal unmounts

### Mobile Full-Screen Modal
```tsx
className="
  max-sm:animate-in
  max-sm:slide-in-from-bottom
  max-sm:duration-300
"
```

---

## 4. Task Completion Animation

### Success Flow
```tsx
// Step 1: Checkbox animation (see above)

// Step 2: Task card shrinks and fades
className="
  transition-all duration-300
  data-[completed=true]:opacity-50
  data-[completed=true]:scale-95
"

// Step 3: Points counter animates up
<AnimatedNumber
  value={newPoints}
  duration={800}
  className="text-3xl font-bold text-purple-600"
/>

// Step 4: Success toast with confetti (optional)
toast.success('Task completed!', {
  description: (
    <div className="flex items-center gap-2">
      <span>You earned</span>
      <span className="font-bold text-green-600">+100 points</span>
      <Sparkles className="h-4 w-4 text-yellow-400" />
    </div>
  ),
  duration: 3000,
});

// Step 5: Confetti animation (using react-confetti)
<Confetti
  width={width}
  height={height}
  recycle={false}
  numberOfPieces={200}
  gravity={0.3}
/>
```

**Complete Animation Sequence** (Total: ~2 seconds):
1. User clicks "Mark Complete" (0ms)
2. Checkbox fills with purple (200ms)
3. Task card fades to 50% opacity (300ms)
4. Success toast appears (immediate)
5. Points counter counts up from old to new value (800ms)
6. Confetti explodes from center (1000ms duration)
7. Task card slides out of list (400ms)

---

## 5. Points Counter Animation

### Animated Number Component
```tsx
function AnimatedNumber({ value, duration = 800, className }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const start = displayValue;
    const end = value;
    const startTime = Date.now();

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (ease-out)
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * eased);

      setDisplayValue(current);

      if (progress === 1) {
        clearInterval(timer);
      }
    }, 16); // ~60fps

    return () => clearInterval(timer);
  }, [value]);

  return <span className={className}>{displayValue.toLocaleString()}</span>;
}
```

**Visual Enhancement**:
```tsx
// Add color flash on point gain
<div className={cn(
  "transition-colors duration-300",
  pointsChanged && pointsChanged > 0 && "text-green-500",
  pointsChanged && pointsChanged < 0 && "text-red-500"
)}>
  <AnimatedNumber value={points} />
</div>
```

---

## 6. List Animations

### Stagger Animation (Items appear one by one)
```tsx
import { motion } from 'framer-motion';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

<motion.div
  variants={container}
  initial="hidden"
  animate="show"
>
  {tasks.map(task => (
    <motion.div key={task.id} variants={item}>
      <TaskCard task={task} />
    </motion.div>
  ))}
</motion.div>
```

**Animation Sequence**:
1. List container fades in
2. Each item fades in + slides up 20px
3. 100ms delay between each item
4. Smooth, professional appearance

### Item Removal Animation
```tsx
<motion.div
  layout
  exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
>
  <TaskCard task={task} />
</motion.div>
```

---

## 7. Notification Badge Animation

### New Notification Pulse
```tsx
<div className="relative">
  <Bell className="h-5 w-5" />
  <span className="
    absolute -top-1 -right-1
    h-4 w-4
    bg-red-500 text-white text-xs
    rounded-full
    flex items-center justify-center
    animate-ping
  " />
  <span className="
    absolute -top-1 -right-1
    h-4 w-4
    bg-red-500 text-white text-xs
    rounded-full
    flex items-center justify-center
  ">
    3
  </span>
</div>
```

**Animation**: Continuous subtle pulse to draw attention

---

## 8. Photo Upload Interaction

### Drag & Drop States
```tsx
const [isDragging, setIsDragging] = useState(false);

<div
  className={cn(
    "border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200",
    isDragging
      ? "border-purple-500 bg-purple-50 scale-105"
      : "border-gray-300 hover:border-purple-400"
  )}
  onDragEnter={() => setIsDragging(true)}
  onDragLeave={() => setIsDragging(false)}
  onDrop={() => setIsDragging(false)}
>
  <Camera className={cn(
    "h-12 w-12 mx-auto mb-3 transition-transform duration-200",
    isDragging && "scale-110 text-purple-500"
  )} />
  <p className="text-sm font-medium">
    {isDragging ? 'Drop your photo here' : 'Click or drag to upload'}
  </p>
</div>
```

**States**:
1. Default: Gray border
2. Hover: Purple border
3. Drag over: Purple background, scale up, icon scales
4. Upload: Progress bar appears

### Upload Progress
```tsx
<div className="space-y-2">
  <div className="flex justify-between text-sm">
    <span>Uploading photo...</span>
    <span>{uploadProgress}%</span>
  </div>
  <Progress value={uploadProgress} className="h-2" />
</div>
```

---

## 9. Tab Switching Animation

### Smooth Tab Transition
```tsx
<Tabs defaultValue="all">
  <TabsList>
    <TabsTrigger value="all" className="
      transition-all duration-200
      data-[state=active]:bg-purple-100
      data-[state=active]:text-purple-700
      data-[state=active]:font-semibold
    ">
      All Tasks
    </TabsTrigger>
  </TabsList>

  <TabsContent value="all" className="
    animate-in fade-in-0 slide-in-from-bottom-2
    duration-300
  ">
    {/* Content fades in and slides up */}
  </TabsContent>
</Tabs>
```

---

## 10. Loading States

### Skeleton Pulse
```tsx
<Skeleton className="h-4 w-full animate-pulse bg-gray-200" />
```

### Shimmer Effect (Advanced)
```css
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.shimmer {
  background: linear-gradient(
    90deg,
    #f0f0f0 0px,
    #f8f8f8 40px,
    #f0f0f0 80px
  );
  background-size: 1000px 100%;
  animation: shimmer 2s infinite linear;
}
```

---

## 11. Page Transitions

### Route Change Animation
```tsx
// Using Framer Motion with Next.js
<motion.div
  initial={{ opacity: 0, x: -20 }}
  animate={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: 20 }}
  transition={{ duration: 0.2 }}
>
  {children}
</motion.div>
```

---

## 12. Scroll Animations

### Reveal on Scroll
```tsx
import { useInView } from 'react-intersection-observer';

function FadeInWhenVisible({ children }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
```

---

## 13. Hover Effects Library

### Glow on Hover
```tsx
className="
  transition-all duration-300
  hover:shadow-[0_0_20px_rgba(124,58,237,0.3)]
"
```

### Slide Border
```tsx
className="
  relative
  before:absolute before:bottom-0 before:left-0
  before:h-0.5 before:w-0 before:bg-purple-600
  before:transition-all before:duration-300
  hover:before:w-full
"
```

### Rotate Icon on Hover
```tsx
<ChevronRight className="
  h-5 w-5
  transition-transform duration-200
  group-hover:translate-x-1
" />
```

---

## 14. Form Validation Animations

### Error Shake
```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}

.error-shake {
  animation: shake 0.5s;
}
```

```tsx
<Input
  className={cn(
    "transition-all duration-200",
    error && "border-red-500 error-shake"
  )}
/>
```

---

## 15. Success Celebrations

### Reward Redemption
```tsx
function RewardRedemptionSuccess({ reward }) {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    setTimeout(() => setShowConfetti(false), 3000);
  }, []);

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 15
      }}
      className="text-center p-8"
    >
      {showConfetti && <Confetti />}

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 5, -5, 0]
        }}
        transition={{
          duration: 0.5,
          repeat: 2
        }}
        className="text-6xl mb-4"
      >
        {reward.emoji}
      </motion.div>

      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Reward Redeemed!
      </h2>

      <div className="flex items-center justify-center gap-2 text-lg">
        <span className="text-red-600 font-bold">-{reward.cost}</span>
        <span className="text-gray-600">points</span>
      </div>
    </motion.div>
  );
}
```

---

## 16. Micro-interactions Checklist

For every interactive element, ensure:

- [ ] **Hover state**: Visual feedback on mouse over
- [ ] **Active/pressed state**: Visual feedback on click
- [ ] **Focus state**: Keyboard navigation support
- [ ] **Disabled state**: Grayed out, cursor not-allowed
- [ ] **Loading state**: Spinner or skeleton
- [ ] **Success state**: Confirmation feedback
- [ ] **Error state**: Clear error indication

---

## 17. Performance Considerations

### Use CSS Transitions for Simple Animations
```tsx
// Prefer this (GPU accelerated)
className="transition-transform duration-200 hover:scale-105"

// Over this (triggers layout recalculation)
className="transition-all duration-200 hover:w-full"
```

### Only Animate These Properties for Best Performance
- `transform` (translate, scale, rotate)
- `opacity`
- `filter` (blur, brightness)

### Avoid Animating
- `width`, `height`
- `margin`, `padding`
- `top`, `left`, `right`, `bottom`

---

## 18. Accessibility for Animations

### Respect prefers-reduced-motion
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

```tsx
// In React
const prefersReducedMotion = useReducedMotion();

<motion.div
  animate={{ x: prefersReducedMotion ? 0 : 100 }}
  transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
>
  {children}
</motion.div>
```

---

## Quick Implementation Guide

### Essential Packages
```bash
npm install framer-motion
npm install react-confetti
npm install sonner # For toasts
```

### Animation Timing Reference
- **Button hover**: 150ms
- **Card hover**: 200ms
- **Modal open/close**: 200-250ms
- **Page transition**: 300ms
- **Success celebration**: 500-800ms
- **Number counter**: 800-1000ms

---

These interaction patterns create a polished, professional feel while maintaining excellent performance. Implement progressively - start with hover states and transitions, then add celebratory animations for key moments.
