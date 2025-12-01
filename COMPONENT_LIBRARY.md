# Component Library - Partner Accountability App

Complete catalog of reusable UI components for rapid development using shadcn/ui and Tailwind CSS.

---

## Component Installation Order

```bash
# Essential components (install first)
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add label
npx shadcn-ui@latest add textarea
npx shadcn-ui@latest add select
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add checkbox
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add progress
npx shadcn-ui@latest add separator
```

---

## 1. Button Components

### Primary Button
```tsx
// Default usage
<Button className="bg-purple-600 hover:bg-purple-700">
  Create Task
</Button>

// With icon
<Button className="bg-purple-600 hover:bg-purple-700">
  <Plus className="mr-2 h-4 w-4" />
  Create Task
</Button>

// Loading state
<Button disabled className="bg-purple-600">
  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
  Creating...
</Button>
```

**Design Specs**:
- Class: `bg-purple-600 text-white hover:bg-purple-700 transition-colors`
- Padding: `px-6 py-3`
- Border radius: `rounded-md`
- Font: `font-semibold`
- Shadow: `shadow-sm hover:shadow-md`

### Secondary Button
```tsx
<Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
  Cancel
</Button>
```

### Danger Button
```tsx
<Button className="bg-red-500 hover:bg-red-600 text-white">
  Delete
</Button>
```

### Ghost Button
```tsx
<Button variant="ghost" className="text-gray-600 hover:text-gray-900 hover:bg-gray-100">
  View Details
</Button>
```

### Icon Button
```tsx
<Button variant="ghost" size="icon" className="h-10 w-10">
  <Bell className="h-5 w-5" />
</Button>
```

---

## 2. Card Components

### Basic Card
```tsx
<Card className="shadow-md hover:shadow-lg transition-shadow">
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Content here */}
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

### Task Card
```tsx
<Card className="p-6 shadow-md hover:shadow-lg transition-all">
  <div className="flex items-start gap-4">
    <Checkbox
      className="mt-1 h-6 w-6"
      checked={task.completed}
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
          <span>{task.dueDate}</span>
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
      <div className="text-2xl font-bold text-purple-600">
        +{task.points}
      </div>
      <div className="text-xs text-gray-500">points</div>
    </div>
  </div>
  <div className="mt-4 flex gap-2">
    <Button variant="ghost" size="sm">View Details</Button>
    <Button size="sm">Mark Complete</Button>
  </div>
</Card>
```

### Habit Card
```tsx
<Card className="p-6 shadow-md border-l-4 border-amber-500">
  <div className="flex items-start justify-between">
    <div>
      <div className="flex items-center gap-2">
        <span className="text-2xl">🚫</span>
        <h3 className="text-lg font-semibold text-gray-900">
          {habit.name}
        </h3>
      </div>
      <div className="mt-2 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <span className="font-medium text-red-600">-{habit.penalty}</span>
          <span>points per violation</span>
        </div>
      </div>
    </div>
    <Badge variant="outline" className={
      habit.weeklyViolations === 0
        ? "bg-green-100 text-green-700"
        : habit.weeklyViolations <= 2
        ? "bg-yellow-100 text-yellow-700"
        : "bg-red-100 text-red-700"
    }>
      {habit.weeklyViolations} this week
    </Badge>
  </div>
  <div className="mt-4 flex items-center gap-2">
    <div className="flex -space-x-2">
      {habit.watchers.map(watcher => (
        <Avatar key={watcher.id} className="border-2 border-white">
          <AvatarImage src={watcher.avatar} />
          <AvatarFallback>{watcher.initials}</AvatarFallback>
        </Avatar>
      ))}
    </div>
    <span className="text-sm text-gray-600">Watched by</span>
  </div>
  <div className="mt-4 flex gap-2">
    <Button variant="ghost" size="sm">View History</Button>
    <Button variant="outline" size="sm">Edit</Button>
  </div>
</Card>
```

### Reward Card
```tsx
<Card className="p-6 shadow-md hover:shadow-xl transition-all text-center aspect-[3/4] flex flex-col justify-between">
  <div>
    <div className="text-6xl mb-4">{reward.emoji}</div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">
      {reward.name}
    </h3>
    <div className="text-3xl font-bold text-purple-600 mb-2">
      {reward.cost}
    </div>
    <div className="text-xs text-gray-500 mb-4">points</div>
  </div>
  <div>
    <div className="text-sm text-gray-600 mb-4">
      Created by {reward.creator}
    </div>
    <Button
      className="w-full"
      disabled={currentPoints < reward.cost}
    >
      {currentPoints < reward.cost ? 'Insufficient Points' : 'Redeem'}
    </Button>
  </div>
</Card>
```

### Partner Card
```tsx
<Card className="p-6 shadow-md hover:shadow-lg transition-all cursor-pointer">
  <div className="flex items-center gap-4">
    <Avatar className="h-16 w-16">
      <AvatarImage src={partner.avatar} />
      <AvatarFallback>{partner.initials}</AvatarFallback>
    </Avatar>
    <div className="flex-1">
      <h3 className="text-xl font-semibold text-gray-900">
        {partner.name}
      </h3>
      <div className="mt-1 flex items-center gap-4 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <CheckSquare className="h-4 w-4" />
          <span>{partner.activeTasks} tasks</span>
        </div>
        <div className="flex items-center gap-1">
          <Target className="h-4 w-4" />
          <span>{partner.activeHabits} habits</span>
        </div>
      </div>
      <div className="mt-1 text-xs text-gray-500">
        Last active: {partner.lastActive}
      </div>
    </div>
    <div className="text-right">
      <div className="text-2xl font-bold text-purple-600">
        {partner.points}
      </div>
      <div className="text-xs text-gray-500">points</div>
    </div>
  </div>
  <div className="mt-4 flex gap-2">
    <Button variant="outline" size="sm" className="flex-1">
      View Details
    </Button>
    <Button variant="ghost" size="sm" className="flex-1">
      <MessageSquare className="mr-1 h-4 w-4" />
      Message
    </Button>
  </div>
</Card>
```

---

## 3. Form Components

### Text Input
```tsx
<div className="space-y-2">
  <Label htmlFor="taskTitle">Task Title *</Label>
  <Input
    id="taskTitle"
    placeholder="Enter task title"
    className="w-full"
  />
  {/* Error state */}
  <p className="text-sm text-red-600">This field is required</p>
</div>
```

### Textarea
```tsx
<div className="space-y-2">
  <Label htmlFor="description">Description</Label>
  <Textarea
    id="description"
    placeholder="Add details..."
    rows={4}
    className="resize-none"
  />
</div>
```

### Select Dropdown
```tsx
<div className="space-y-2">
  <Label htmlFor="partner">Assign to Partner</Label>
  <Select>
    <SelectTrigger id="partner">
      <SelectValue placeholder="Select a partner" />
    </SelectTrigger>
    <SelectContent>
      <SelectItem value="john">John Doe</SelectItem>
      <SelectItem value="sarah">Sarah Smith</SelectItem>
    </SelectContent>
  </Select>
</div>
```

### Checkbox
```tsx
<div className="flex items-center space-x-2">
  <Checkbox id="photoRequired" />
  <Label
    htmlFor="photoRequired"
    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
  >
    Require photo proof
  </Label>
</div>
```

### Number Input
```tsx
<div className="space-y-2">
  <Label htmlFor="points">Point Value *</Label>
  <Input
    id="points"
    type="number"
    placeholder="e.g., 50, 100"
    min="0"
    step="5"
  />
</div>
```

### Date/Time Picker
```tsx
<div className="space-y-2">
  <Label>Deadline</Label>
  <div className="flex gap-2">
    <Input type="date" className="flex-1" />
    <Input type="time" className="flex-1" />
  </div>
</div>
```

---

## 4. Modal/Dialog Components

### Basic Dialog
```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button>Create Task</Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-[600px]">
    <DialogHeader>
      <DialogTitle>Create New Task</DialogTitle>
      <DialogDescription>
        Add a new task for yourself or your partner.
      </DialogDescription>
    </DialogHeader>
    <div className="grid gap-4 py-4">
      {/* Form fields */}
    </div>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button>Create Task</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Confirmation Dialog
```tsx
<Dialog>
  <DialogContent className="sm:max-w-[425px]">
    <DialogHeader>
      <DialogTitle>Redeem Reward</DialogTitle>
    </DialogHeader>
    <div className="py-4">
      <div className="text-center mb-4">
        <div className="text-6xl mb-2">🎬</div>
        <h3 className="text-xl font-semibold mb-2">Movie Night</h3>
        <div className="space-y-1 text-sm text-gray-600">
          <p>Point Cost: <span className="font-bold text-purple-600">500</span></p>
          <p>Your Current Points: <span className="font-bold">1,250</span></p>
          <p>After Redemption: <span className="font-bold">750</span></p>
        </div>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-900">
        John will be notified when you redeem this reward.
      </div>
    </div>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button>Redeem Now</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Full-Screen Modal (Mobile)
```tsx
{/* On mobile, use different styling */}
<Dialog>
  <DialogContent className="sm:max-w-[600px] max-sm:h-full max-sm:max-w-full max-sm:rounded-none">
    {/* Content */}
  </DialogContent>
</Dialog>
```

---

## 5. Navigation Components

### Desktop Sidebar
```tsx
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

  {/* Navigation Links */}
  <nav className="flex-1 px-3 py-2">
    <NavLink href="/app/dashboard" icon={Home}>Dashboard</NavLink>
    <NavLink href="/app/partners" icon={Users}>Partners</NavLink>
    <NavLink href="/app/tasks" icon={CheckSquare}>Tasks</NavLink>
    <NavLink href="/app/habits" icon={Target}>Habits</NavLink>
    <NavLink href="/app/rewards" icon={Gift}>Rewards</NavLink>
    <NavLink href="/app/messages" icon={MessageSquare} badge={3}>
      Messages
    </NavLink>
  </nav>

  {/* User Profile */}
  <div className="p-4 border-t border-gray-200">
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src={user.avatar} />
        <AvatarFallback>{user.initials}</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-gray-900 truncate">
          {user.name}
        </div>
      </div>
      <Button variant="ghost" size="icon">
        <Settings className="h-5 w-5" />
      </Button>
    </div>
  </div>
</aside>

{/* NavLink Component */}
function NavLink({ href, icon: Icon, badge, children }) {
  const isActive = usePathname() === href;

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-lg mb-1 transition-colors",
        isActive
          ? "bg-purple-100 text-purple-700 font-semibold"
          : "text-gray-700 hover:bg-gray-100"
      )}
    >
      <Icon className="h-5 w-5" />
      <span className="flex-1">{children}</span>
      {badge && (
        <Badge className="bg-red-500 text-white">{badge}</Badge>
      )}
    </Link>
  );
}
```

### Mobile Bottom Navigation
```tsx
<nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 flex justify-around items-center z-50">
  <NavButton href="/app/dashboard" icon={Home}>Home</NavButton>
  <NavButton href="/app/tasks" icon={CheckSquare}>Tasks</NavButton>
  <NavButton href="/app/partners" icon={Users}>Partners</NavButton>
  <NavButton href="/app/rewards" icon={Gift}>Rewards</NavButton>
</nav>

{/* NavButton Component */}
function NavButton({ href, icon: Icon, children }) {
  const isActive = usePathname() === href;

  return (
    <Link
      href={href}
      className="flex flex-col items-center gap-1 min-w-[64px] py-2 px-3 rounded-lg transition-colors"
    >
      <Icon className={cn(
        "h-6 w-6",
        isActive ? "text-purple-600" : "text-gray-500"
      )} />
      <span className={cn(
        "text-xs",
        isActive ? "text-purple-600 font-semibold" : "text-gray-600"
      )}>
        {children}
      </span>
    </Link>
  );
}
```

### Mobile Header
```tsx
<header className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between z-40">
  <Button variant="ghost" size="icon" onClick={() => setMenuOpen(true)}>
    <Menu className="h-6 w-6" />
  </Button>

  <h1 className="text-lg font-semibold text-gray-900">{pageTitle}</h1>

  <div className="flex items-center gap-2">
    <Button variant="ghost" size="icon">
      <Bell className="h-5 w-5" />
    </Button>
    <Avatar className="h-8 w-8">
      <AvatarImage src={user.avatar} />
      <AvatarFallback>{user.initials}</AvatarFallback>
    </Avatar>
  </div>
</header>
```

---

## 6. Badge/Tag Components

### Status Badge
```tsx
{/* Pending */}
<Badge className="bg-gray-100 text-gray-700">Pending</Badge>

{/* In Progress */}
<Badge className="bg-purple-100 text-purple-700">In Progress</Badge>

{/* Completed */}
<Badge className="bg-green-100 text-green-700">Completed</Badge>

{/* Overdue */}
<Badge className="bg-red-100 text-red-700">Overdue</Badge>
```

### Notification Badge
```tsx
<div className="relative">
  <Bell className="h-5 w-5" />
  <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
    3
  </span>
</div>
```

### Point Change Badge
```tsx
{/* Positive */}
<div className="flex items-center gap-1 text-green-600">
  <TrendingUp className="h-4 w-4" />
  <span className="font-semibold">+100</span>
</div>

{/* Negative */}
<div className="flex items-center gap-1 text-red-600">
  <TrendingDown className="h-4 w-4" />
  <span className="font-semibold">-25</span>
</div>
```

---

## 7. List Components

### Activity List
```tsx
<div className="space-y-3">
  {activities.map(activity => (
    <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50">
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center",
        activity.type === 'task' && "bg-purple-100",
        activity.type === 'habit' && "bg-red-100",
        activity.type === 'reward' && "bg-green-100"
      )}>
        {activity.type === 'task' && <CheckSquare className="h-5 w-5 text-purple-600" />}
        {activity.type === 'habit' && <Target className="h-5 w-5 text-red-600" />}
        {activity.type === 'reward' && <Gift className="h-5 w-5 text-green-600" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-900">{activity.description}</p>
        <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
      </div>
      <div className={cn(
        "text-sm font-semibold whitespace-nowrap",
        activity.points > 0 ? "text-green-600" : "text-red-600"
      )}>
        {activity.points > 0 ? '+' : ''}{activity.points} pts
      </div>
    </div>
  ))}
</div>
```

---

## 8. Empty State Components

### Generic Empty State
```tsx
<div className="flex flex-col items-center justify-center py-12 px-4 text-center">
  <div className="w-24 h-24 mb-4 text-gray-300">
    {/* Icon or illustration */}
    <Icon className="w-full h-full" />
  </div>
  <h3 className="text-lg font-semibold text-gray-900 mb-2">
    {title}
  </h3>
  <p className="text-sm text-gray-600 max-w-sm mb-6">
    {description}
  </p>
  <Button>{ctaText}</Button>
</div>
```

### Task Empty State
```tsx
<EmptyState
  icon={CheckSquare}
  title="No tasks yet"
  description="Create a task to start holding yourself accountable."
  ctaText="Create Task"
  onCtaClick={() => setCreateModalOpen(true)}
/>
```

---

## 9. Toast/Notification Components

### Success Toast
```tsx
import { toast } from 'sonner';

// Usage
toast.success('Task completed!', {
  description: 'You earned 100 points',
});
```

### Error Toast
```tsx
toast.error('Failed to create task', {
  description: 'Please try again later',
});
```

### Custom Toast with Action
```tsx
toast('Partner invitation sent', {
  description: 'John will receive an email invitation',
  action: {
    label: 'Undo',
    onClick: () => console.log('Undo'),
  },
});
```

---

## 10. Loading States

### Skeleton Loader
```tsx
<Card className="p-6">
  <div className="flex items-start gap-4">
    <Skeleton className="h-6 w-6 rounded" />
    <div className="flex-1 space-y-2">
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </div>
    <Skeleton className="h-8 w-16" />
  </div>
</Card>
```

### Spinner
```tsx
<div className="flex items-center justify-center py-12">
  <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
</div>
```

---

## 11. File Upload Component

### Photo Upload Area
```tsx
<div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-400 transition-colors cursor-pointer">
  <input
    type="file"
    accept="image/*"
    className="hidden"
    id="photo-upload"
    onChange={handleFileChange}
  />
  <label htmlFor="photo-upload" className="cursor-pointer">
    <Camera className="h-12 w-12 mx-auto text-gray-400 mb-3" />
    <p className="text-sm font-medium text-gray-900 mb-1">
      Click or drag to upload
    </p>
    <p className="text-xs text-gray-500">
      PNG, JPG up to 10MB
    </p>
  </label>
</div>
```

---

## 12. Progress Components

### Progress Bar
```tsx
<div className="space-y-2">
  <div className="flex justify-between text-sm">
    <span className="text-gray-600">Progress to goal</span>
    <span className="font-semibold text-gray-900">75%</span>
  </div>
  <Progress value={75} className="h-2" />
</div>
```

---

## Component Combination Examples

### Page Header with Action
```tsx
<div className="flex items-center justify-between mb-6">
  <div>
    <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
    <p className="text-gray-600 mt-1">Manage your accountability tasks</p>
  </div>
  <Button>
    <Plus className="mr-2 h-4 w-4" />
    Create Task
  </Button>
</div>
```

### Filter Tabs with Count
```tsx
<Tabs defaultValue="all" className="mb-6">
  <TabsList>
    <TabsTrigger value="all">
      All Tasks
      <Badge className="ml-2 bg-gray-200 text-gray-700">12</Badge>
    </TabsTrigger>
    <TabsTrigger value="my-tasks">
      My Tasks
      <Badge className="ml-2 bg-purple-100 text-purple-700">5</Badge>
    </TabsTrigger>
    <TabsTrigger value="assigned">
      Assigned to Me
      <Badge className="ml-2 bg-purple-100 text-purple-700">7</Badge>
    </TabsTrigger>
  </TabsList>
</Tabs>
```

---

## Utility Components

### Avatar Group
```tsx
<div className="flex -space-x-2">
  {partners.map(partner => (
    <Avatar key={partner.id} className="border-2 border-white">
      <AvatarImage src={partner.avatar} />
      <AvatarFallback>{partner.initials}</AvatarFallback>
    </Avatar>
  ))}
  {moreCount > 0 && (
    <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
      +{moreCount}
    </div>
  )}
</div>
```

### Stat Display
```tsx
<div className="grid grid-cols-2 gap-4">
  <div className="text-center p-4 bg-gray-50 rounded-lg">
    <div className="text-3xl font-bold text-purple-600">24</div>
    <div className="text-sm text-gray-600 mt-1">Tasks Completed</div>
  </div>
  <div className="text-center p-4 bg-gray-50 rounded-lg">
    <div className="text-3xl font-bold text-purple-600">3</div>
    <div className="text-sm text-gray-600 mt-1">Active Habits</div>
  </div>
</div>
```

---

## Responsive Patterns

### Responsive Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {items.map(item => (
    <Card key={item.id}>{/* Content */}</Card>
  ))}
</div>
```

### Responsive Stack
```tsx
<div className="flex flex-col lg:flex-row gap-6">
  <div className="lg:w-2/3">{/* Main content */}</div>
  <div className="lg:w-1/3">{/* Sidebar */}</div>
</div>
```

---

## Animation Classes (Tailwind)

```css
/* Hover lift */
.hover-lift {
  @apply transition-all hover:shadow-lg hover:-translate-y-0.5;
}

/* Fade in */
.fade-in {
  @apply animate-in fade-in duration-200;
}

/* Slide in from right */
.slide-in-right {
  @apply animate-in slide-in-from-right duration-300;
}

/* Scale on hover */
.scale-hover {
  @apply transition-transform hover:scale-105;
}
```

---

## Quick Implementation Checklist

When building a new page:

1. Install required shadcn/ui components
2. Copy relevant card/list components from this doc
3. Adapt color classes to match your theme
4. Add responsive classes (sm:, md:, lg:)
5. Implement loading states with skeletons
6. Add empty states for zero data
7. Include error handling with toasts
8. Test mobile responsiveness

---

This component library provides copy-paste ready components that match the design system and can be rapidly implemented in your Next.js app.
