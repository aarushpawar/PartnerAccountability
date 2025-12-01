# Database Schema Design

## Overview

This document defines the complete PostgreSQL database schema for the Partner Accountability system. The schema is designed for Supabase PostgreSQL with Row-Level Security (RLS) policies.

## Entity Relationship Diagram (Textual)

```
users (Supabase Auth)
  ├── 1:N → partnerships (as user_id)
  ├── 1:N → partnerships (as partner_id)
  ├── 1:N → tasks (as creator_id)
  ├── 1:N → tasks (as assignee_id)
  ├── 1:N → habits (as user_id)
  ├── 1:N → habit_violations (as user_id / marked_by_user_id)
  ├── 1:N → rewards (as user_id)
  ├── 1:N → reward_purchases (as user_id)
  ├── 1:N → messages (as sender_id)
  └── 1:N → points_transactions (as user_id)

partnerships
  ├── 1:N → tasks (partnership context)
  ├── 1:N → messages (conversation context)
  └── 1:N → habit_violations (partnership context)

tasks
  ├── 1:1 → partnerships
  └── 1:N → points_transactions

habits
  └── 1:N → habit_violations

rewards
  └── 1:N → reward_purchases

habit_violations
  └── 1:N → points_transactions

reward_purchases
  └── 1:N → points_transactions
```

## Schema Definitions

### 1. Users Table

**Note:** Supabase Auth manages the core `auth.users` table. We create a public profile table for extended user data.

```sql
-- Extends Supabase auth.users with profile information
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  points_balance INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT positive_points CHECK (points_balance >= 0)
);

-- Index for efficient lookups
CREATE INDEX idx_profiles_email ON public.profiles(email);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view all profiles"
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- Trigger to create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Trigger to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
```

### 2. Partnerships Table

Manages accountability partnerships between users.

```sql
CREATE TYPE partnership_status AS ENUM ('pending', 'active', 'declined', 'ended');

CREATE TABLE public.partnerships (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  partner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  status partnership_status NOT NULL DEFAULT 'pending',

  -- Metadata
  requested_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  accepted_at TIMESTAMPTZ,
  ended_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Constraints
  CONSTRAINT different_users CHECK (user_id != partner_id),
  CONSTRAINT unique_partnership UNIQUE (user_id, partner_id)
);

-- Indexes for efficient queries
CREATE INDEX idx_partnerships_user_id ON public.partnerships(user_id);
CREATE INDEX idx_partnerships_partner_id ON public.partnerships(partner_id);
CREATE INDEX idx_partnerships_status ON public.partnerships(status);
CREATE INDEX idx_partnerships_active ON public.partnerships(user_id, partner_id)
  WHERE status = 'active';

-- Enable RLS
ALTER TABLE public.partnerships ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their partnerships"
  ON public.partnerships FOR SELECT
  USING (auth.uid() = user_id OR auth.uid() = partner_id);

CREATE POLICY "Users can create partnership requests"
  ON public.partnerships FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their partnership requests"
  ON public.partnerships FOR UPDATE
  USING (auth.uid() = user_id OR auth.uid() = partner_id);

CREATE POLICY "Users can delete their partnerships"
  ON public.partnerships FOR DELETE
  USING (auth.uid() = user_id OR auth.uid() = partner_id);

-- Updated timestamp trigger
CREATE TRIGGER update_partnerships_updated_at
  BEFORE UPDATE ON public.partnerships
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
```

### 3. Tasks Table

Tasks that partners assign to each other.

```sql
CREATE TYPE task_status AS ENUM ('pending', 'in_progress', 'pending_verification', 'completed', 'expired', 'cancelled');

CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Relationships
  partnership_id UUID NOT NULL REFERENCES public.partnerships(id) ON DELETE CASCADE,
  creator_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  assignee_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  -- Task details
  title TEXT NOT NULL,
  description TEXT,
  points INTEGER NOT NULL,
  deadline TIMESTAMPTZ,

  -- Status and completion
  status task_status NOT NULL DEFAULT 'pending',
  completed_at TIMESTAMPTZ,
  verified_at TIMESTAMPTZ,

  -- Photo proof
  photo_url TEXT,
  photo_uploaded_at TIMESTAMPTZ,

  -- Visibility
  is_public BOOLEAN NOT NULL DEFAULT false,

  -- Metadata
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Constraints
  CONSTRAINT positive_points CHECK (points > 0),
  CONSTRAINT different_users CHECK (creator_id != assignee_id)
);

-- Indexes
CREATE INDEX idx_tasks_partnership_id ON public.tasks(partnership_id);
CREATE INDEX idx_tasks_creator_id ON public.tasks(creator_id);
CREATE INDEX idx_tasks_assignee_id ON public.tasks(assignee_id);
CREATE INDEX idx_tasks_status ON public.tasks(status);
CREATE INDEX idx_tasks_deadline ON public.tasks(deadline) WHERE deadline IS NOT NULL;
CREATE INDEX idx_tasks_public ON public.tasks(is_public) WHERE is_public = true;

-- Composite index for common queries
CREATE INDEX idx_tasks_assignee_status ON public.tasks(assignee_id, status);

-- Enable RLS
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their tasks"
  ON public.tasks FOR SELECT
  USING (
    auth.uid() = creator_id OR
    auth.uid() = assignee_id OR
    is_public = true
  );

CREATE POLICY "Users can create tasks for their partners"
  ON public.tasks FOR INSERT
  WITH CHECK (
    auth.uid() = creator_id AND
    EXISTS (
      SELECT 1 FROM public.partnerships
      WHERE id = partnership_id
      AND status = 'active'
      AND (user_id = creator_id OR partner_id = creator_id)
    )
  );

CREATE POLICY "Task participants can update tasks"
  ON public.tasks FOR UPDATE
  USING (auth.uid() = creator_id OR auth.uid() = assignee_id);

CREATE POLICY "Task creators can delete tasks"
  ON public.tasks FOR DELETE
  USING (auth.uid() = creator_id);

-- Updated timestamp trigger
CREATE TRIGGER update_tasks_updated_at
  BEFORE UPDATE ON public.tasks
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
```

### 4. Habits Table

Negative habits that users want to avoid.

```sql
CREATE TABLE public.habits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Relationships
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  partnership_id UUID REFERENCES public.partnerships(id) ON DELETE CASCADE,

  -- Habit details
  name TEXT NOT NULL,
  description TEXT,
  points_penalty INTEGER NOT NULL,

  -- Status
  is_active BOOLEAN NOT NULL DEFAULT true,

  -- Metadata
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Constraints
  CONSTRAINT positive_penalty CHECK (points_penalty > 0)
);

-- Indexes
CREATE INDEX idx_habits_user_id ON public.habits(user_id);
CREATE INDEX idx_habits_partnership_id ON public.habits(partnership_id);
CREATE INDEX idx_habits_active ON public.habits(user_id, is_active) WHERE is_active = true;

-- Enable RLS
ALTER TABLE public.habits ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view habits in their partnerships"
  ON public.habits FOR SELECT
  USING (
    auth.uid() = user_id OR
    EXISTS (
      SELECT 1 FROM public.partnerships
      WHERE id = partnership_id
      AND status = 'active'
      AND (user_id = auth.uid() OR partner_id = auth.uid())
    )
  );

CREATE POLICY "Users can create their own habits"
  ON public.habits FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own habits"
  ON public.habits FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own habits"
  ON public.habits FOR DELETE
  USING (auth.uid() = user_id);

-- Updated timestamp trigger
CREATE TRIGGER update_habits_updated_at
  BEFORE UPDATE ON public.habits
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
```

### 5. Habit Violations Table

Log of habit violations marked by partners.

```sql
CREATE TABLE public.habit_violations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Relationships
  habit_id UUID NOT NULL REFERENCES public.habits(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  marked_by_user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  partnership_id UUID NOT NULL REFERENCES public.partnerships(id) ON DELETE CASCADE,

  -- Violation details
  notes TEXT,
  points_deducted INTEGER NOT NULL,

  -- Photo proof (optional)
  photo_url TEXT,

  -- Metadata
  violated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Constraints
  CONSTRAINT positive_points_deducted CHECK (points_deducted > 0),
  CONSTRAINT different_users CHECK (user_id != marked_by_user_id)
);

-- Indexes
CREATE INDEX idx_habit_violations_habit_id ON public.habit_violations(habit_id);
CREATE INDEX idx_habit_violations_user_id ON public.habit_violations(user_id);
CREATE INDEX idx_habit_violations_marked_by ON public.habit_violations(marked_by_user_id);
CREATE INDEX idx_habit_violations_partnership_id ON public.habit_violations(partnership_id);
CREATE INDEX idx_habit_violations_violated_at ON public.habit_violations(violated_at DESC);

-- Enable RLS
ALTER TABLE public.habit_violations ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view violations in their partnerships"
  ON public.habit_violations FOR SELECT
  USING (
    auth.uid() = user_id OR
    auth.uid() = marked_by_user_id
  );

CREATE POLICY "Partners can create violations"
  ON public.habit_violations FOR INSERT
  WITH CHECK (
    auth.uid() = marked_by_user_id AND
    EXISTS (
      SELECT 1 FROM public.partnerships
      WHERE id = partnership_id
      AND status = 'active'
      AND (
        (user_id = marked_by_user_id AND partner_id = habit_violations.user_id) OR
        (partner_id = marked_by_user_id AND user_id = habit_violations.user_id)
      )
    )
  );
```

### 6. Rewards Table

Rewards that users can purchase with points.

```sql
CREATE TABLE public.rewards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Relationships
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  -- Reward details
  name TEXT NOT NULL,
  description TEXT,
  points_cost INTEGER NOT NULL,

  -- Status
  is_active BOOLEAN NOT NULL DEFAULT true,

  -- Metadata
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Constraints
  CONSTRAINT positive_cost CHECK (points_cost > 0)
);

-- Indexes
CREATE INDEX idx_rewards_user_id ON public.rewards(user_id);
CREATE INDEX idx_rewards_active ON public.rewards(user_id, is_active) WHERE is_active = true;

-- Enable RLS
ALTER TABLE public.rewards ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own rewards"
  ON public.rewards FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own rewards"
  ON public.rewards FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own rewards"
  ON public.rewards FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own rewards"
  ON public.rewards FOR DELETE
  USING (auth.uid() = user_id);

-- Updated timestamp trigger
CREATE TRIGGER update_rewards_updated_at
  BEFORE UPDATE ON public.rewards
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
```

### 7. Reward Purchases Table

Log of reward purchases.

```sql
CREATE TABLE public.reward_purchases (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Relationships
  reward_id UUID NOT NULL REFERENCES public.rewards(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  -- Purchase details
  reward_name TEXT NOT NULL, -- Denormalized for history
  points_spent INTEGER NOT NULL,

  -- Metadata
  purchased_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Constraints
  CONSTRAINT positive_points_spent CHECK (points_spent > 0)
);

-- Indexes
CREATE INDEX idx_reward_purchases_reward_id ON public.reward_purchases(reward_id);
CREATE INDEX idx_reward_purchases_user_id ON public.reward_purchases(user_id);
CREATE INDEX idx_reward_purchases_purchased_at ON public.reward_purchases(purchased_at DESC);

-- Enable RLS
ALTER TABLE public.reward_purchases ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own purchases"
  ON public.reward_purchases FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own purchases"
  ON public.reward_purchases FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

### 8. Messages Table

Chat messages between partners.

```sql
CREATE TABLE public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Relationships
  partnership_id UUID NOT NULL REFERENCES public.partnerships(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  -- Message content
  content TEXT NOT NULL,

  -- Read status
  is_read BOOLEAN NOT NULL DEFAULT false,
  read_at TIMESTAMPTZ,

  -- Metadata
  sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Constraints
  CONSTRAINT non_empty_content CHECK (length(trim(content)) > 0)
);

-- Indexes
CREATE INDEX idx_messages_partnership_id ON public.messages(partnership_id, sent_at DESC);
CREATE INDEX idx_messages_sender_id ON public.messages(sender_id);
CREATE INDEX idx_messages_unread ON public.messages(partnership_id, is_read) WHERE is_read = false;

-- Enable RLS
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view messages in their partnerships"
  ON public.messages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.partnerships
      WHERE id = partnership_id
      AND (user_id = auth.uid() OR partner_id = auth.uid())
    )
  );

CREATE POLICY "Users can send messages in their partnerships"
  ON public.messages FOR INSERT
  WITH CHECK (
    auth.uid() = sender_id AND
    EXISTS (
      SELECT 1 FROM public.partnerships
      WHERE id = partnership_id
      AND status = 'active'
      AND (user_id = sender_id OR partner_id = sender_id)
    )
  );

CREATE POLICY "Users can mark messages as read"
  ON public.messages FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.partnerships
      WHERE id = partnership_id
      AND (user_id = auth.uid() OR partner_id = auth.uid())
    )
  );
```

### 9. Points Transactions Table

Audit log of all points changes.

```sql
CREATE TYPE transaction_type AS ENUM (
  'task_completed',
  'habit_violation',
  'reward_purchased',
  'manual_adjustment'
);

CREATE TABLE public.points_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Relationships
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  -- Transaction details
  type transaction_type NOT NULL,
  amount INTEGER NOT NULL, -- Positive for gains, negative for losses
  balance_after INTEGER NOT NULL,

  -- References (nullable based on type)
  task_id UUID REFERENCES public.tasks(id) ON DELETE SET NULL,
  habit_violation_id UUID REFERENCES public.habit_violations(id) ON DELETE SET NULL,
  reward_purchase_id UUID REFERENCES public.reward_purchases(id) ON DELETE SET NULL,

  -- Description
  description TEXT NOT NULL,

  -- Metadata
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  -- Constraints
  CONSTRAINT non_zero_amount CHECK (amount != 0),
  CONSTRAINT non_negative_balance CHECK (balance_after >= 0)
);

-- Indexes
CREATE INDEX idx_points_transactions_user_id ON public.points_transactions(user_id, created_at DESC);
CREATE INDEX idx_points_transactions_type ON public.points_transactions(type);
CREATE INDEX idx_points_transactions_task_id ON public.points_transactions(task_id) WHERE task_id IS NOT NULL;

-- Enable RLS
ALTER TABLE public.points_transactions ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own transactions"
  ON public.points_transactions FOR SELECT
  USING (auth.uid() = user_id);

-- Note: INSERT is handled by database functions/triggers, not directly by users
```

## Database Functions

### Update Points Balance

Function to safely update points and create transaction log.

```sql
CREATE OR REPLACE FUNCTION public.update_points_balance(
  p_user_id UUID,
  p_type transaction_type,
  p_amount INTEGER,
  p_description TEXT,
  p_task_id UUID DEFAULT NULL,
  p_habit_violation_id UUID DEFAULT NULL,
  p_reward_purchase_id UUID DEFAULT NULL
)
RETURNS public.points_transactions AS $$
DECLARE
  v_new_balance INTEGER;
  v_transaction public.points_transactions;
BEGIN
  -- Lock the user row to prevent concurrent updates
  SELECT points_balance INTO v_new_balance
  FROM public.profiles
  WHERE id = p_user_id
  FOR UPDATE;

  -- Calculate new balance
  v_new_balance := v_new_balance + p_amount;

  -- Check for negative balance
  IF v_new_balance < 0 THEN
    RAISE EXCEPTION 'Insufficient points balance';
  END IF;

  -- Update profile balance
  UPDATE public.profiles
  SET points_balance = v_new_balance
  WHERE id = p_user_id;

  -- Create transaction record
  INSERT INTO public.points_transactions (
    user_id,
    type,
    amount,
    balance_after,
    description,
    task_id,
    habit_violation_id,
    reward_purchase_id
  ) VALUES (
    p_user_id,
    p_type,
    p_amount,
    v_new_balance,
    p_description,
    p_task_id,
    p_habit_violation_id,
    p_reward_purchase_id
  ) RETURNING * INTO v_transaction;

  RETURN v_transaction;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
```

### Auto-expire Tasks

Function to automatically expire tasks past deadline.

```sql
CREATE OR REPLACE FUNCTION public.expire_old_tasks()
RETURNS void AS $$
BEGIN
  UPDATE public.tasks
  SET status = 'expired'
  WHERE status IN ('pending', 'in_progress')
    AND deadline IS NOT NULL
    AND deadline < NOW();
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Can be called periodically via a cron job or pg_cron extension
```

## Views

### Active Partnerships View

Simplifies querying active partnerships with partner details.

```sql
CREATE VIEW public.active_partnerships_view AS
SELECT
  p.id as partnership_id,
  p.user_id,
  p.partner_id,
  p.accepted_at,
  u1.full_name as user_name,
  u1.avatar_url as user_avatar,
  u2.full_name as partner_name,
  u2.avatar_url as partner_avatar
FROM public.partnerships p
JOIN public.profiles u1 ON p.user_id = u1.id
JOIN public.profiles u2 ON p.partner_id = u2.id
WHERE p.status = 'active';
```

### User Points Summary View

Aggregates points statistics for users.

```sql
CREATE VIEW public.user_points_summary AS
SELECT
  user_id,
  SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END) as total_earned,
  SUM(CASE WHEN amount < 0 THEN ABS(amount) ELSE 0 END) as total_spent,
  COUNT(*) as transaction_count,
  MAX(created_at) as last_transaction_at
FROM public.points_transactions
GROUP BY user_id;
```

## Data Retention

For a small-scale personal app, we keep all data indefinitely. If needed in the future:

- Archive completed tasks older than 1 year
- Retain points transactions indefinitely for audit
- Keep all messages for conversation history
- Soft delete partnerships (mark as ended, don't remove)

## Backup Strategy

Supabase automatically handles:
- Daily backups (free tier: 7 days retention)
- Point-in-time recovery (paid tiers)

Additional recommendations:
- Monthly manual backup export via Supabase dashboard
- Store critical data exports in Google Drive (free)

## Performance Considerations

### Index Strategy

All foreign keys are indexed for efficient joins. Additional indexes:
- Composite indexes for common query patterns
- Partial indexes for filtered queries (e.g., active status)
- Descending indexes for timestamp columns (recent-first queries)

### Query Optimization

- Use SELECT with specific columns, not SELECT *
- Leverage views for complex joins
- Use COUNT(*) sparingly, paginate instead
- Enable query plan analysis in Supabase dashboard

### Estimated Storage

For 10 users over 1 year:
- Profiles: ~1KB × 10 = 10KB
- Partnerships: ~1KB × 45 (max pairs) = 45KB
- Tasks: ~2KB × 1000 = 2MB
- Messages: ~500B × 5000 = 2.5MB
- Points transactions: ~500B × 2000 = 1MB
- Other tables: ~1MB
- **Total: ~7MB** (well under 500MB limit)

### Photo Storage

- Average photo: 2MB (after compression)
- 10 users × 50 photos/year = 500 photos
- Total: ~1GB (within 2GB free tier)

## Migration Strategy

Migrations are stored in `/supabase/migrations/` and applied in order.

Initial migration will:
1. Create all tables
2. Create indexes
3. Enable RLS
4. Create policies
5. Create functions and triggers
6. Create views

Future migrations:
- One file per change
- Include rollback instructions in comments
- Test on local Supabase before production

## Seed Data

Development seed data for testing:

```sql
-- Create test users (done via Supabase Auth UI)
-- Create test partnerships
-- Create sample tasks, habits, rewards
-- Add test messages
```

See `/supabase/seed.sql` for complete seed script.

---

Document Version: 1.0
Last Updated: 2025-11-30
Author: Full-Stack Architect (Claude)
