# Product Requirements Document (PRD)
# Partner Accountability Web Application

**Document Version:** 1.0
**Last Updated:** 2025-11-30
**Product Manager:** Product Strategy (Claude)
**Status:** Active Development

---

## Executive Summary

### Problem Statement
People struggle with self-accountability when pursuing goals and avoiding negative habits. External accountability from trusted partners significantly increases success rates, but existing solutions are either too complex (productivity apps), too public (social media challenges), or lack gamification elements that maintain engagement.

### Solution Overview
Partner Accountability is a private web application that enables small groups of friends (up to 10 users) to create mutual accountability partnerships. Partners assign tasks, track habit avoidance, earn points through verified completion, and redeem personalized rewards. The system combines task management, habit tracking, gamification (points system), and lightweight messaging in a single, privacy-focused platform.

### Business Impact
**Target Outcome:** Personal use application for close friend groups with zero operational costs and minimal maintenance requirements.

**Success Criteria:**
- 100% of target users (10 max) onboarded within 2 weeks of launch
- 70% weekly active user rate after 1 month
- Average 5+ tasks completed per user per week
- Zero infrastructure costs maintained (free tier compliance)

### Resource Requirements
- **Development Time:** 4-6 weeks (single full-stack developer)
- **Infrastructure Cost:** $0/month (Vercel + Supabase free tiers)
- **Maintenance:** <2 hours/month after initial stabilization
- **Domain Cost:** Optional ($12/year for custom domain)

### Risk Assessment
**HIGH PRIORITY RISKS:**
1. **Free tier limitations** - Mitigation: Conservative usage monitoring, 10-user cap
2. **User engagement drop-off** - Mitigation: Simple UX, instant gratification (points), push notifications
3. **Privacy concerns** - Mitigation: Private-by-default, Row-Level Security, no data sharing

**MEDIUM PRIORITY RISKS:**
4. **Technical debt from rapid development** - Mitigation: Clear architecture documentation, TypeScript
5. **Partnership conflicts** - Mitigation: Easy partnership dissolution, clear verification flows

---

## 1. Product Overview

### 1.1 Product Vision

**Long-term Vision (1-2 years):**
Create the most frictionless way for close friends to hold each other accountable, making mutual support feel like a game rather than a chore.

**MVP Vision (Next 6 weeks):**
Enable two partners to successfully assign tasks, verify completion with photos, track negative habits, and redeem rewards using a simple point system—all within a clean, mobile-friendly interface.

### 1.2 Target Users

#### Primary Persona: "Committed Chris"
**Demographics:**
- Age: 25-35
- Tech-savviness: High (comfortable with web apps)
- Location: Any (remote-friendly)
- Relationship: Close friends or accountability buddies

**Goals:**
- Build better habits (fitness, reading, skill development)
- Break bad habits (excessive social media, procrastination)
- Feel supported in personal growth
- Track progress with tangible metrics

**Frustrations:**
- Generic productivity apps lack personal accountability
- Public social challenges feel performative
- Complex systems require too much setup
- Partners forget to check in

**How this product helps:**
- Private, focused environment with trusted partners
- Gamification makes accountability fun
- Photo proof provides easy verification
- Points system creates clear progress metrics

#### Secondary Persona: "Buddy Brad"
**Demographics:**
- Age: 22-40
- Tech-savviness: Medium
- Relationship: Friend supporting Chris

**Goals:**
- Help friend succeed
- Participate casually without heavy commitment
- Minimal time investment (<15 min/day)

**Frustrations:**
- Doesn't want another complex app
- Forgets to check progress
- Unsure how to provide meaningful support

**How this product helps:**
- Simple, intuitive interface
- Notifications keep engagement passive
- Clear actions (verify task, mark violation)
- Reward creation makes support tangible

### 1.3 Value Proposition

**For Users:**
"Stay accountable to your goals with a friend, earn points for completing tasks, and redeem personalized rewards—all in a private, gamified environment."

**Unique Advantages:**
1. **Private by design** - No public leaderboards or social pressure
2. **True mutual accountability** - Both partners hold each other accountable (not one-way coaching)
3. **Personalized rewards** - Users create their own meaningful rewards
4. **Friction-free verification** - Photo proof in 2 taps
5. **Zero cost** - No subscriptions, no ads, no hidden costs

### 1.4 Success Criteria

#### User Engagement Metrics
- **Weekly Active Users (WAU):** 70% of registered users
- **Tasks Per User Per Week:** Average 5+ tasks completed
- **Partnership Retention:** 80% of partnerships active after 1 month
- **Photo Verification Rate:** 60% of tasks include photo proof

#### Technical Performance Metrics
- **Page Load Time:** <2 seconds on 3G connection
- **API Response Time:** <500ms for 95th percentile
- **Uptime:** 99.5% (acceptable for personal use)
- **Mobile Usability:** 100% features functional on mobile

#### Product Quality Metrics
- **Task Completion Rate:** 65% of assigned tasks completed before deadline
- **Habit Violation Accuracy:** <5% disputes (partners agree on violations)
- **Reward Redemption:** 40% of earned points redeemed within 3 months
- **Message Response Time:** 80% of messages read within 24 hours

### 1.5 Assumptions

**User Behavior Assumptions:**
1. Users have at least one close friend willing to partner
2. Users can commit to 15-30 minutes daily for accountability
3. Partners trust each other to fairly verify tasks
4. Users prefer private accountability over public
5. Gamification (points) increases motivation

**Technical Assumptions:**
1. All users have modern browsers (2020+)
2. Users have smartphones for photo capture
3. Average 10 tasks/user/week won't exceed free tier
4. 10 concurrent users won't cause performance issues
5. Supabase free tier remains available

**Business Assumptions:**
1. No monetization needed (personal use only)
2. Maintenance can be minimal (<2 hours/month)
3. Users accept Vercel subdomain (custom domain optional)
4. No legal/compliance requirements for private use

---

## 2. User Research & Analysis

### 2.1 Jobs-to-Be-Done (JTBD) Framework

#### Primary Job
**"When** I want to achieve a personal goal or break a bad habit, **I want to** have someone check my progress and celebrate my wins, **so that** I stay motivated and accountable even when I don't feel like it."

**Emotional Job:**
- Feel supported and not alone in challenges
- Experience pride from verified achievements
- Maintain motivation through gamification

**Social Job:**
- Strengthen friendships through mutual support
- Create shared experiences and inside jokes
- Build trust through consistency

**Functional Job:**
- Track tasks and habits with minimal friction
- Verify completion with objective proof
- Visualize progress through points

#### Supporting Jobs
1. **Task Assignment:** "Make it easy for my partner to give me specific, achievable tasks"
2. **Proof of Completion:** "Quickly show I completed a task without lengthy explanations"
3. **Habit Tracking:** "Let my partner catch me when I slip up on bad habits"
4. **Reward Planning:** "Create motivating rewards I actually care about"

### 2.2 User Personas (Detailed)

#### Persona 1: "Growth-Focused Gina"
**Background:**
- 28 years old, marketing manager
- Works remotely, struggles with structure
- Has accountability partner (college friend Sam)
- Active on personal development podcasts/books

**Daily Routine:**
- Checks app at 8am (morning planning)
- Completes 2-3 tasks throughout day
- Uploads task photos immediately after completion
- Checks partner's progress during lunch break
- Reviews points before bed (reinforcement)

**Tasks She Assigns to Partner:**
- "Read 30 minutes before bed" (10 points)
- "No phone during meals" (5 points)
- "Complete 1 online course lesson" (15 points)

**Habits She Tracks:**
- Instagram scrolling before bed (-10 points)
- Skipping morning workout (-15 points)

**Rewards She Creates:**
- "Guilt-free Netflix binge night" (100 points)
- "Buy that book I've been eyeing" (75 points)
- "Take a personal day off" (200 points)

**Pain Points:**
- Forgets to upload task photos immediately
- Feels bad marking partner's violations
- Wants more visual progress indicators

**App Usage Pattern:**
- Logs in 3-5 times daily
- Spends 5-10 minutes per session
- Heavy mobile user (90% mobile, 10% desktop)

#### Persona 2: "Supportive Sam"
**Background:**
- 29 years old, software engineer
- Naturally disciplined, doesn't need much accountability
- Partnered with Gina to help her succeed
- Prefers low-maintenance commitments

**Daily Routine:**
- Checks app once in morning (review Gina's tasks)
- Verifies tasks during breaks
- Responds to messages passively
- Assigns 1-2 simple tasks to Gina weekly

**App Usage Pattern:**
- Logs in 1-2 times daily
- Spends 2-5 minutes per session
- Desktop and mobile equally
- Reactive (notifications drive engagement)

**Tasks He Assigns to Gina:**
- "Send me your completed task list" (5 points)
- "Meal prep for the week" (20 points)

**Habits He Tracks (for himself):**
- Checking work email after 7pm (-5 points)

**Pain Points:**
- Forgets to verify Gina's tasks promptly
- Unsure what tasks to assign
- Doesn't engage with rewards system much

### 2.3 User Journey Maps

#### Journey 1: First-Time User Onboarding

**Scenario:** Gina signs up and invites Sam to be accountability partners

**Steps:**
1. **Discovery** (External)
   - Gina hears about app from friend
   - Emotion: Curious, skeptical about "another app"

2. **Sign Up**
   - Lands on homepage, sees clear value prop
   - Clicks "Get Started"
   - Enters email, password, full name
   - **Pain Point:** Needs to verify email (friction)
   - Emotion: Hopeful, slightly impatient

3. **Profile Setup**
   - Prompted to upload avatar (optional, skips)
   - Sees empty dashboard with "Find a Partner" CTA
   - Emotion: Ready to start, needs direction

4. **Partner Invitation**
   - Clicks "Find Partner"
   - Searches for Sam by email
   - Sends partnership request
   - Sees "Pending" status
   - Emotion: Excited, waiting

5. **Partnership Accepted**
   - Sam receives email notification
   - Sam signs up, accepts partnership
   - Gina gets notification "Sam accepted!"
   - Both see active partnership on dashboard
   - Emotion: Relieved, motivated

6. **First Task Assignment**
   - Gina clicks "Create Task for Sam"
   - Fills in: Title, Description, Points, Deadline
   - Toggles "Require Photo Proof"
   - Clicks "Assign Task"
   - Sam receives notification
   - Emotion: Engaged, creative

7. **First Task Completion**
   - Sam completes task
   - Clicks "Mark Complete"
   - Uploads photo from phone
   - Gina receives "Ready to Verify" notification
   - Gina views photo, clicks "Approve"
   - Sam sees "+15 points" animation
   - Emotion: Accomplished, validated

**Critical Success Moments:**
- Partnership acceptance (builds commitment)
- First task verified (proves value)
- Points awarded (reinforcement)

**Friction Points to Minimize:**
- Email verification (can we skip for private use?)
- Empty state after signup (needs clear next action)
- Waiting for partner to join (send reminder email)

#### Journey 2: Daily Active User Flow

**Scenario:** Gina's typical weekday interaction

**Morning (8:00 AM):**
1. Opens app on phone (from bookmark)
2. Dashboard shows:
   - Points balance: 247 points
   - 3 tasks assigned by Sam (2 pending, 1 due today)
   - 1 task from yesterday pending Sam's verification
   - Notification badge: 1 new message
3. Clicks task "30-min morning walk"
4. Sees details, deadline (tonight 8pm)
5. Mental note: will complete after standup
6. Checks message from Sam: "Great job yesterday!"
7. Sends quick reply: "Thanks! Got 3 today, let's do this"
8. Closes app

**Midday (12:30 PM):**
1. Completes walk, takes selfie with fitness tracker
2. Opens app
3. Finds "30-min morning walk" task
4. Clicks "Mark Complete"
5. Uploads photo
6. Sees "Waiting for verification" badge
7. +15 points pending animation
8. Closes app

**Evening (7:00 PM):**
1. Notification: "Sam verified your task! +15 points"
2. Opens app
3. Sees points balance: 262 points
4. Notices Sam completed 2 tasks
5. Clicks Sam's task "Read before bed"
6. Reviews uploaded photo (book page)
7. Clicks "Verify"
8. Adds message: "Love that book!"
9. Checks rewards catalog
10. Hovers over "Movie night" (100 points) - not yet
11. Closes app

**Pain Points in Daily Flow:**
- Photo upload slow on bad connection
- Notification fatigue if too frequent
- Forgetting to verify partner's tasks

**Delight Moments:**
- Points increment animation
- Partner verification notification
- Approaching reward threshold

#### Journey 3: Habit Violation & Recovery

**Scenario:** Gina breaks her "no Instagram before bed" habit

**Evening (10:45 PM):**
1. Gina scrolls Instagram for 30 minutes before bed
2. Realizes she broke habit
3. Goes to sleep, feels guilty

**Next Morning (8:30 AM):**
1. Sam opens app
2. Notices it's past midnight, Gina didn't complete "Read before bed" task
3. Suspects Instagram habit violation
4. Clicks "Habits" tab
5. Sees Gina's habit: "No Instagram before bed (-10 points)"
6. Clicks "Mark Violation"
7. Adds note: "Caught ya! Get back on track today"
8. Confirms
9. Gina's balance: 262 → 252 points

**Gina's Response (9:00 AM):**
1. Opens app
2. Sees notification: "Sam marked a habit violation"
3. Initial emotion: Defensive, annoyed
4. Reads Sam's note: "Caught ya! Get back on track today"
5. Emotion shifts: Accountable, motivated
6. Replies: "You're right, my bad. No excuses tonight!"
7. Checks updated points: 252
8. Emotion: Determined to recover points

**Critical Design Considerations:**
- Violation tone must be supportive, not punitive
- Allow notes for context
- Keep point penalties reasonable
- Show violation as "recovery opportunity" not "failure"

### 2.4 Voice of Customer (Hypothetical Insights)

**If we interviewed 10 target users, expected feedback:**

**Positive Feedback:**
- "Love that it's private, just me and my friend"
- "Points make boring tasks feel like a game"
- "Photo proof is genius—no lying to myself"
- "Finally an app that's not trying to sell me something"

**Feature Requests:**
- "Can we have group challenges (3-4 people)?"
- "Wish I could schedule recurring tasks"
- "Want a weekly summary email"
- "Need dark mode for night usage"

**Concerns:**
- "What if my partner forgets to verify my tasks?"
- "Can I delete a task if I assigned it by mistake?"
- "Is my data private? Who can see it?"
- "What happens if we want to end the partnership?"

---

## 3. Functional Requirements

### 3.1 Core Features (MVP)

#### Feature 1: User Authentication

**Description:** Secure email/password registration and login using Supabase Auth.

**User Stories:**

**US-1.1: User Registration**
- **As a** new user
- **I want to** create an account with my email and password
- **So that** I can access the accountability platform

**Acceptance Criteria:**
- Given I'm on the signup page
- When I enter valid email, password (min 8 chars), and full name
- Then my account is created and I'm redirected to the dashboard
- And I receive a verification email

**US-1.2: User Login**
- **As a** returning user
- **I want to** log in with my credentials
- **So that** I can access my accountability data

**Acceptance Criteria:**
- Given I'm on the login page
- When I enter my correct email and password
- Then I'm authenticated and redirected to the dashboard
- And my session persists until I log out

**US-1.3: Password Reset**
- **As a** user who forgot my password
- **I want to** reset it via email
- **So that** I can regain access to my account

**Acceptance Criteria:**
- Given I'm on the login page
- When I click "Forgot Password" and enter my email
- Then I receive a password reset link via email
- And clicking the link allows me to set a new password

**Business Rules:**
- Email must be unique
- Password minimum 8 characters
- Email verification optional for MVP (can enable later)
- Max 10 total users allowed

**Priority:** P0 (Blocker)
**Effort:** 3 days

---

#### Feature 2: Partnership Management

**Description:** Users can find, invite, and manage accountability partnerships.

**User Stories:**

**US-2.1: Find User by Email**
- **As a** user
- **I want to** search for other users by email address
- **So that** I can send them a partnership request

**Acceptance Criteria:**
- Given I'm on the "Find Partner" page
- When I enter a valid email address and click "Search"
- Then I see the user profile (name, avatar) if they exist
- And I see a "Send Request" button
- And I see "User not found" if email doesn't exist

**US-2.2: Send Partnership Request**
- **As a** user
- **I want to** send a partnership invitation
- **So that** I can start accountability with a friend

**Acceptance Criteria:**
- Given I found a user and clicked "Send Request"
- When the request is sent
- Then the recipient receives an in-app notification
- And the recipient receives an email notification
- And the partnership appears as "Pending" in my list

**US-2.3: Accept Partnership Request**
- **As a** user who received a partnership request
- **I want to** accept or decline the request
- **So that** I can control who I partner with

**Acceptance Criteria:**
- Given I have a pending partnership request
- When I click "Accept"
- Then the partnership status changes to "Active"
- And both users see each other in "Active Partners" list
- And both users receive a confirmation notification

**US-2.4: End Partnership**
- **As a** user in an active partnership
- **I want to** end the partnership
- **So that** I can stop accountability if it's not working

**Acceptance Criteria:**
- Given I'm in an active partnership
- When I click "End Partnership" and confirm
- Then the partnership status changes to "Ended"
- And both users are notified
- And historical data (tasks, messages) is preserved but read-only

**Business Rules:**
- Users can have multiple active partnerships (1-to-many)
- Cannot send duplicate requests to same user
- Declined requests cannot be re-sent for 7 days
- Only active partnerships allow task assignment

**Priority:** P0 (Blocker)
**Effort:** 5 days

---

#### Feature 3: Task Assignment & Completion

**Description:** Partners assign tasks to each other with point values, deadlines, and optional photo proof requirements.

**User Stories:**

**US-3.1: Create Task for Partner**
- **As a** user in an active partnership
- **I want to** create a task for my partner
- **So that** I can assign them accountability goals

**Acceptance Criteria:**
- Given I'm viewing my active partnership
- When I click "Assign Task" and fill in:
  - Title (required, max 100 chars)
  - Description (optional, max 500 chars)
  - Points value (required, 1-100)
  - Deadline (optional, date + time)
  - Require photo proof (checkbox)
- Then the task is created with status "Pending"
- And my partner receives a notification
- And the task appears in their task list

**US-3.2: View Assigned Tasks**
- **As a** user
- **I want to** see all tasks assigned to me
- **So that** I know what I need to complete

**Acceptance Criteria:**
- Given I'm on the Tasks page
- When I view my assigned tasks
- Then I see tasks grouped by status:
  - Pending (not started)
  - In Progress (marked started)
  - Pending Verification (completed, awaiting partner approval)
  - Completed (verified)
  - Expired (past deadline)
- And each task shows: title, points, deadline (if set), photo requirement badge
- And tasks are sorted by deadline (urgent first)

**US-3.3: Mark Task Complete (No Photo)**
- **As a** user with an assigned task
- **I want to** mark it as complete
- **So that** I can claim the points

**Acceptance Criteria:**
- Given I have a task without photo requirement
- When I click "Mark Complete"
- Then task status changes to "Pending Verification"
- And my partner receives a "Ready to Verify" notification
- And points show as "pending"

**US-3.4: Mark Task Complete (With Photo)**
- **As a** user with an assigned task requiring photo proof
- **I want to** upload a photo as proof of completion
- **So that** my partner can verify I actually did it

**Acceptance Criteria:**
- Given I have a task with photo requirement
- When I click "Mark Complete"
- Then I'm prompted to upload a photo
- And I can take a new photo OR select from gallery
- And photo is uploaded to Supabase Storage
- And task status changes to "Pending Verification" with photo attached
- And my partner can view the photo

**US-3.5: Verify Task Completion**
- **As a** user who assigned a task
- **I want to** verify my partner completed it
- **So that** they receive the points

**Acceptance Criteria:**
- Given my partner marked a task "Complete"
- When I view the task and click "Verify"
- Then task status changes to "Completed"
- And points are added to partner's balance
- And a points transaction is logged
- And my partner receives a "+X points" notification
- And partner sees a success animation

**US-3.6: Reject Task Completion**
- **As a** user who assigned a task
- **I want to** reject completion if proof is insufficient
- **So that** my partner redoes it properly

**Acceptance Criteria:**
- Given my partner marked a task "Complete"
- When I click "Reject" and provide a reason
- Then task status reverts to "In Progress"
- And no points are awarded
- And my partner receives notification with rejection reason
- And partner can re-submit with better proof

**US-3.7: Auto-Expire Tasks**
- **As a** system
- **I want to** automatically mark tasks as expired after deadline
- **So that** old tasks don't clutter the interface

**Acceptance Criteria:**
- Given a task has a deadline
- When the deadline passes and task is not completed
- Then task status changes to "Expired"
- And no points can be earned
- And both users are notified

**Business Rules:**
- Only active partnership partners can assign tasks
- Points value: 1-100 (prevents abuse)
- Creators can edit task details before partner starts
- Creators can delete tasks if not yet started
- Photo max size: 5MB, formats: JPG, PNG, HEIC
- Photos compressed to max 1920px width automatically
- Tasks can be marked "public" to share with other partners (future)

**Priority:** P0 (Blocker)
**Effort:** 8 days

---

#### Feature 4: Habit Avoidance Tracking

**Description:** Users define negative habits they want to avoid, and partners mark violations with point penalties.

**User Stories:**

**US-4.1: Create Habit to Avoid**
- **As a** user
- **I want to** define a bad habit I'm trying to break
- **So that** my partner can hold me accountable

**Acceptance Criteria:**
- Given I'm on the Habits page
- When I click "Add Habit" and fill in:
  - Habit name (required, max 100 chars, e.g., "Instagram before bed")
  - Description (optional, max 500 chars)
  - Points penalty (required, 1-50)
  - Assign to partnership (select active partnership)
- Then the habit is created with status "Active"
- And my partner can see it in their "Partner Habits" list
- And the habit appears in my "My Habits" list

**US-4.2: Mark Habit Violation**
- **As a** user monitoring my partner's habits
- **I want to** mark when they violate a habit
- **So that** they lose points and stay accountable

**Acceptance Criteria:**
- Given I'm viewing my partner's habits
- When I click on a habit and select "Mark Violation"
- Then I can optionally add:
  - Notes (context, encouragement)
  - Photo proof (optional)
  - Violation timestamp (defaults to now)
- And when I confirm
- Then a habit violation record is created
- And points are deducted from partner's balance
- And a points transaction is logged
- And partner receives notification with my notes

**US-4.3: View My Habit Violations**
- **As a** user
- **I want to** see when I violated my habits
- **So that** I can track my patterns and improve

**Acceptance Criteria:**
- Given I'm on the Habits page
- When I view a specific habit
- Then I see a list of violations with:
  - Date/time
  - Points deducted
  - Partner's notes
  - Photo (if attached)
- And I see violation frequency (e.g., "3 times this week")
- And I see a trend chart (future enhancement)

**US-4.4: Deactivate Habit**
- **As a** user
- **I want to** deactivate a habit I no longer want to track
- **So that** it doesn't clutter my active habits

**Acceptance Criteria:**
- Given I have an active habit
- When I click "Deactivate"
- Then habit status changes to "Inactive"
- And it no longer appears in partner's active monitoring list
- And historical violations are preserved
- And I can reactivate it later

**Business Rules:**
- Penalty points: 1-50 (prevents excessive punishment)
- Only assigned partner can mark violations
- Violations cannot be deleted (audit trail)
- User can dispute violation via message (no formal dispute system in MVP)
- Deactivated habits can be reactivated

**Priority:** P0 (MVP Core)
**Effort:** 5 days

---

#### Feature 5: Rewards System

**Description:** Users create personalized rewards and purchase them with earned points.

**User Stories:**

**US-5.1: Create Personal Reward**
- **As a** user
- **I want to** create a reward I can redeem with points
- **So that** I have motivation to complete tasks

**Acceptance Criteria:**
- Given I'm on the Rewards page
- When I click "Add Reward" and fill in:
  - Reward name (required, max 100 chars)
  - Description (optional, max 500 chars)
  - Points cost (required, minimum 10)
- Then the reward is created with status "Active"
- And it appears in my rewards catalog
- And I can see how many points I need to afford it

**US-5.2: Purchase Reward**
- **As a** user with sufficient points
- **I want to** redeem a reward
- **So that** I can enjoy the benefit I earned

**Acceptance Criteria:**
- Given I have enough points for a reward
- When I click on the reward and select "Redeem"
- Then I see a confirmation dialog showing points cost
- And when I confirm
- Then points are deducted from my balance
- And a reward purchase record is created
- And a points transaction is logged
- And I see a success message: "Reward redeemed! Enjoy your [reward name]"
- And my partners receive notification (optional celebration)

**US-5.3: View Reward Purchase History**
- **As a** user
- **I want to** see my past reward redemptions
- **So that** I can track what I've earned

**Acceptance Criteria:**
- Given I'm on the Rewards page
- When I click "Purchase History"
- Then I see a list of all redeemed rewards with:
  - Reward name
  - Points spent
  - Purchase date
- And list is sorted by most recent first

**US-5.4: Edit Reward**
- **As a** user
- **I want to** edit a reward's details
- **So that** I can adjust costs or descriptions

**Acceptance Criteria:**
- Given I have a reward I created
- When I click "Edit" and change name, description, or points cost
- Then changes are saved
- And if I reduce points cost, I can now afford it sooner

**US-5.5: Deactivate Reward**
- **As a** user
- **I want to** deactivate rewards I no longer want
- **So that** my catalog stays relevant

**Acceptance Criteria:**
- Given I have an active reward
- When I click "Deactivate"
- Then reward status changes to "Inactive"
- And it no longer appears in my active catalog
- And I can reactivate it later

**Business Rules:**
- Only user can create/redeem their own rewards
- Points cost minimum: 10 (prevents trivial rewards)
- Cannot redeem if insufficient points (hard block)
- Purchase history preserved indefinitely
- Partners cannot see each other's rewards (privacy)

**Priority:** P1 (MVP Nice-to-Have, can defer 1 week)
**Effort:** 4 days

---

#### Feature 6: Points System

**Description:** Central points ledger tracking all point gains and losses with full audit trail.

**User Stories:**

**US-6.1: View Points Balance**
- **As a** user
- **I want to** see my current points balance
- **So that** I know how many points I have to spend

**Acceptance Criteria:**
- Given I'm logged in
- When I view the dashboard or header
- Then I see my current points balance prominently displayed
- And the balance updates in real-time when points change
- And I see a visual indicator (color, badge) if balance is low

**US-6.2: View Points Transaction History**
- **As a** user
- **I want to** see all my points transactions
- **So that** I can understand how I earned/spent points

**Acceptance Criteria:**
- Given I'm on the Points page
- When I view my transaction history
- Then I see all transactions with:
  - Type icon (task completed, habit violation, reward purchased)
  - Amount (+/- points)
  - Description (e.g., "Completed: 30-min walk")
  - Balance after transaction
  - Timestamp
- And transactions are sorted by most recent first
- And I can filter by type (gains vs. losses)

**US-6.3: Points Update Notification**
- **As a** user
- **I want to** be notified when my points change
- **So that** I feel immediate gratification/consequence

**Acceptance Criteria:**
- Given my points balance changed
- When the change occurs
- Then I see an animated notification showing:
  - +/- points amount
  - Reason (task verified, habit violation, reward redeemed)
  - New balance
- And the animation is visually distinct for gains (green, upward) vs. losses (red, downward)
- And I receive a push notification if enabled

**Business Rules:**
- Points cannot go negative (hard constraint)
- All point changes must have associated transaction record
- Transaction types: task_completed, habit_violation, reward_purchased, manual_adjustment
- Manual adjustments only for admin/debug (not user-facing in MVP)
- Transactions cannot be deleted (audit trail)

**Priority:** P0 (Blocker)
**Effort:** 3 days (integrated with tasks/habits/rewards)

---

#### Feature 7: Basic Messaging

**Description:** Simple text-based chat between partners within each partnership.

**User Stories:**

**US-7.1: Send Message to Partner**
- **As a** user
- **I want to** send a text message to my partner
- **So that** we can communicate about tasks and encouragement

**Acceptance Criteria:**
- Given I'm viewing an active partnership
- When I click "Messages" and type a message
- Then I can send messages up to 1000 characters
- And the message appears in the conversation thread
- And my partner receives a real-time notification
- And the message is marked as "sent" with timestamp

**US-7.2: Receive Messages Real-Time**
- **As a** user
- **I want to** see new messages instantly
- **So that** I can have real-time conversations

**Acceptance Criteria:**
- Given I'm viewing the messages screen
- When my partner sends a message
- Then the message appears instantly without refresh
- And I hear a subtle notification sound (optional, user setting)
- And the message is marked "unread" until I view it

**US-7.3: Message Read Receipts**
- **As a** user
- **I want to** know if my partner read my message
- **So that** I know they're aware of my communication

**Acceptance Criteria:**
- Given I sent a message
- When my partner views the conversation
- Then my message shows "Read" status with timestamp
- And I can see when they last read messages

**US-7.4: Unread Message Badge**
- **As a** user
- **I want to** see how many unread messages I have
- **So that** I don't miss important communications

**Acceptance Criteria:**
- Given I have unread messages
- When I view the navigation or dashboard
- Then I see a badge showing unread count
- And the badge clears when I read all messages

**Business Rules:**
- Messages only between active partnerships
- No message editing (prevents disputes)
- No message deletion (audit trail)
- Messages limited to text (no images/files in MVP)
- Real-time updates via Supabase Realtime
- Messages retained indefinitely

**Priority:** P1 (MVP Nice-to-Have)
**Effort:** 5 days

---

#### Feature 8: Dashboard & Navigation

**Description:** Central hub showing overview of tasks, points, partnerships, and recent activity.

**User Stories:**

**US-8.1: View Dashboard Overview**
- **As a** user
- **I want to** see a summary of my accountability status
- **So that** I can quickly understand what needs attention

**Acceptance Criteria:**
- Given I'm logged in and on the dashboard
- Then I see:
  - Current points balance (prominent)
  - Active partnerships count
  - Tasks assigned to me (count + urgent today)
  - Tasks pending my verification (count)
  - Unread messages count
  - Recent activity feed (last 5 transactions)
- And I can click any widget to navigate to details
- And dashboard loads in <2 seconds

**US-8.2: Responsive Navigation**
- **As a** user on mobile
- **I want to** easily navigate between sections
- **So that** I can use the app on my phone

**Acceptance Criteria:**
- Given I'm on mobile (<768px width)
- When I view the app
- Then I see a bottom navigation bar with icons:
  - Dashboard (Home icon)
  - Tasks (CheckSquare icon)
  - Habits (Target icon)
  - Rewards (Gift icon)
  - Messages (MessageSquare icon)
- And current section is highlighted
- And tapping icon navigates instantly

**US-8.3: Desktop Sidebar Navigation**
- **As a** user on desktop
- **I want to** see persistent navigation
- **So that** I can quickly switch between sections

**Acceptance Criteria:**
- Given I'm on desktop (≥1024px width)
- When I view the app
- Then I see a left sidebar with:
  - Logo + app name
  - Navigation links with icons + labels
  - User profile section (avatar, name, points)
  - Logout button
- And current section is highlighted
- And sidebar is always visible

**Business Rules:**
- Dashboard is default landing page after login
- Empty states shown if no data (e.g., no partnerships, no tasks)
- Loading states for async data
- Error states with retry option

**Priority:** P0 (Blocker)
**Effort:** 4 days

---

### 3.2 Feature Prioritization (RICE Scoring)

**Formula:** RICE = (Reach × Impact × Confidence) / Effort

| Feature | Reach (users) | Impact (1-3) | Confidence (%) | Effort (days) | RICE Score | Priority |
|---------|---------------|--------------|----------------|---------------|------------|----------|
| User Authentication | 10 | 3 | 100% | 3 | 10.0 | P0 |
| Partnership Management | 10 | 3 | 100% | 5 | 6.0 | P0 |
| Task Assignment | 10 | 3 | 100% | 8 | 3.75 | P0 |
| Points System | 10 | 3 | 100% | 3 | 10.0 | P0 |
| Dashboard | 10 | 2 | 100% | 4 | 5.0 | P0 |
| Habit Tracking | 10 | 2 | 90% | 5 | 3.6 | P0 |
| Rewards System | 10 | 2 | 80% | 4 | 4.0 | P1 |
| Messaging | 8 | 2 | 80% | 5 | 2.56 | P1 |
| Email Notifications | 10 | 1 | 90% | 2 | 4.5 | P2 |
| Push Notifications | 7 | 2 | 70% | 6 | 1.63 | P3 |
| Profile Customization | 5 | 1 | 100% | 2 | 2.5 | P3 |

**MVP Scope (Weeks 1-4):**
- P0: Authentication, Partnerships, Tasks, Points, Dashboard, Habits
- P1 (if time): Rewards, Messaging

**Post-MVP (Weeks 5-6):**
- Email notifications
- Polish & bug fixes
- Performance optimization

---

### 3.3 User Flows (Visual Descriptions)

#### Flow 1: Task Creation to Completion

```
[Creator View]
1. Dashboard → Click "Active Partnership: Sam"
2. Partnership Detail → Click "Assign Task"
3. Task Form:
   - Title: "30-min morning walk"
   - Description: "Get outside before 9am"
   - Points: 15
   - Deadline: Tomorrow 9:00 AM
   - Require Photo: YES
4. Click "Assign" → Task created, Sam notified

[Assignee View - Sam]
5. Receives notification: "New task from Gina"
6. Dashboard → Tasks section shows badge "1 new"
7. Clicks into Tasks → Sees "30-min morning walk" (Pending)
8. Next morning, completes walk
9. Opens task → Click "Mark Complete"
10. Camera opens → Takes selfie with fitness tracker
11. Photo uploads → Shows preview
12. Click "Submit" → Status: Pending Verification

[Creator View - Gina]
13. Receives notification: "Sam completed a task, ready to verify"
14. Opens Tasks → "Pending Verification" tab
15. Clicks task → Views photo
16. Photo looks good → Click "Verify"
17. Confirmation: "Task verified! Sam earned 15 points"

[Assignee View - Sam]
18. Receives notification: "+15 points! Task verified"
19. Dashboard shows animation: Points 250 → 265
20. Task moves to "Completed" tab
21. Points transaction logged
```

#### Flow 2: Habit Violation

```
[User View - Gina]
1. Creates habit:
   - Name: "No Instagram before bed"
   - Penalty: 10 points
   - Partnership: Sam
2. Saves, habit active

[Partner View - Sam, next evening]
3. 11 PM, sees Gina online on Instagram (external observation)
4. Opens app → Habits → "Partner Habits"
5. Clicks "No Instagram before bed"
6. Click "Mark Violation"
7. Adds note: "Caught you scrolling! No excuses tomorrow"
8. Click "Confirm"
9. Gina's points: 265 → 255

[User View - Gina]
10. Receives notification: "Sam marked a habit violation: -10 points"
11. Opens notification → Reads Sam's note
12. Replies via message: "Ugh you're right, I'll do better!"
13. Checks points balance: 255
14. Feels accountable, sets alarm to read instead tomorrow
```

---

## 4. Non-Functional Requirements

### 4.1 Performance

**Response Time:**
- API requests: <500ms (95th percentile)
- Page loads: <2s on 3G connection
- Image uploads: <3s for 5MB photo on 4G
- Real-time message delivery: <1s latency

**Throughput:**
- Support 10 concurrent users
- Handle 100 API requests/minute total
- 50 database queries/minute

**Scalability:**
- Architecture supports 100 users with no code changes
- Database schema indexed for 1000s of tasks
- Free tier capacity: 500MB DB, 2GB storage

### 4.2 Security

**Authentication:**
- Passwords hashed with bcrypt (Supabase default)
- JWT tokens for session management
- Token expiration: 7 days
- Secure password reset via email

**Authorization:**
- Row-Level Security (RLS) on all tables
- Users can only access their own data and partnership data
- No cross-partnership data leakage
- API routes validate user permissions

**Data Privacy:**
- All partnerships private by default
- No public profiles or leaderboards
- Photo URLs signed (Supabase Storage security)
- Messages encrypted in transit (HTTPS)

**Compliance:**
- HTTPS only (enforced by Vercel)
- No third-party analytics (privacy-first)
- No data selling/sharing
- User can delete account (GDPR-ready)

### 4.3 Reliability

**Uptime:**
- Target: 99.5% uptime (acceptable for personal use)
- Depends on Vercel and Supabase SLAs

**Data Durability:**
- Supabase automatic daily backups (7-day retention)
- Manual monthly backup exports
- No single point of failure (Vercel edge, Supabase replicas)

**Error Handling:**
- Graceful degradation if API fails
- Retry logic for failed uploads
- User-friendly error messages
- Fallback UI for offline mode (future)

### 4.4 Usability

**Accessibility:**
- WCAG 2.1 AA compliance target
- Keyboard navigation support
- Focus indicators on all interactive elements
- Alt text on all images
- Sufficient color contrast (4.5:1 for text)
- Screen reader compatible

**Mobile Responsiveness:**
- Mobile-first design
- Touch targets minimum 44x44px
- Responsive layouts for 320px - 1920px widths
- Native-like interactions (swipe, pull-to-refresh)

**Internationalization:**
- English only for MVP
- Architecture supports i18n (future)

### 4.5 Maintainability

**Code Quality:**
- TypeScript for type safety
- ESLint + Prettier for code consistency
- Component-driven architecture
- Clear separation of concerns

**Documentation:**
- Architecture documentation (complete)
- Database schema documentation (complete)
- API endpoint documentation (Swagger future)
- Component storybook (future)

**Testing:**
- Unit tests for utility functions (Vitest)
- Integration tests for critical flows (Playwright)
- Manual testing for MVP
- Test coverage target: 60% for MVP

### 4.6 Compatibility

**Browsers:**
- Chrome 90+ (primary)
- Safari 14+ (iOS support)
- Firefox 88+
- Edge 90+
- No IE11 support

**Devices:**
- iOS 14+ (Safari)
- Android 10+ (Chrome)
- Desktop (Windows, Mac, Linux)

**Screen Sizes:**
- 320px - 1920px width
- Optimized for 375px (mobile) and 1440px (desktop)

---

## 5. Technical Considerations

### 5.1 Architecture Overview

**See:** `ARCHITECTURE.md` for complete technical specification

**Summary:**
- **Frontend:** Next.js 14 (App Router) + React + Tailwind CSS + shadcn/ui
- **Backend:** Next.js API Routes (serverless)
- **Database:** PostgreSQL (Supabase)
- **Authentication:** Supabase Auth (JWT)
- **Storage:** Supabase Storage (photos)
- **Real-time:** Supabase Realtime (messages, notifications)
- **Hosting:** Vercel (frontend + API)

### 5.2 Database Schema

**See:** `DATABASE_SCHEMA.md` for complete schema with tables, indexes, and RLS policies

**Key Tables:**
- `profiles` - User data, points balance
- `partnerships` - Accountability relationships
- `tasks` - Assigned tasks with verification
- `habits` - Negative habits to avoid
- `habit_violations` - Violation log
- `rewards` - User-created rewards
- `reward_purchases` - Purchase history
- `messages` - Partner chat
- `points_transactions` - Full audit log

### 5.3 API Design

**RESTful Conventions:**
- Resource-based URLs
- Standard HTTP methods (GET, POST, PATCH, DELETE)
- Consistent JSON responses
- Proper status codes

**Example Endpoints:**

```
Authentication:
POST /api/auth/signup
POST /api/auth/login
POST /api/auth/logout

Partnerships:
GET /api/partnerships (list user's partnerships)
POST /api/partnerships (create request)
POST /api/partnerships/[id]/accept
DELETE /api/partnerships/[id]

Tasks:
GET /api/tasks (list with filters)
POST /api/tasks (create)
PATCH /api/tasks/[id] (update)
POST /api/tasks/[id]/complete (mark complete with photo)
POST /api/tasks/[id]/verify (verify completion)
DELETE /api/tasks/[id]

Habits:
GET /api/habits
POST /api/habits
POST /api/habits/violations (mark violation)

Rewards:
GET /api/rewards
POST /api/rewards
POST /api/rewards/[id]/purchase

Messages:
GET /api/messages/[partnershipId]
POST /api/messages

Points:
GET /api/points/balance
GET /api/points/history
```

### 5.4 Data Model (Key Relationships)

```
User (Profile)
  ├── Has Many: Partnerships (as user or partner)
  ├── Has Many: Tasks Created
  ├── Has Many: Tasks Assigned
  ├── Has Many: Habits
  ├── Has Many: Rewards
  └── Has Many: Points Transactions

Partnership
  ├── Belongs To: User (requester)
  ├── Belongs To: User (recipient)
  ├── Has Many: Tasks
  ├── Has Many: Messages
  └── Has Many: Habit Violations

Task
  ├── Belongs To: Partnership
  ├── Belongs To: User (creator)
  ├── Belongs To: User (assignee)
  └── Has One: Points Transaction (on verification)

Habit
  ├── Belongs To: User
  ├── Belongs To: Partnership
  └── Has Many: Habit Violations

Habit Violation
  ├── Belongs To: Habit
  ├── Belongs To: User (violator)
  ├── Belongs To: User (marker)
  └── Has One: Points Transaction
```

### 5.5 Infrastructure Requirements

**Free Tier Limits:**

**Vercel:**
- Bandwidth: 100GB/month
- Execution time: 100 hours/month
- Edge requests: Unlimited
- Deployments: Unlimited

**Supabase:**
- Database: 500MB storage
- File storage: 2GB
- Monthly active users: 50,000
- Realtime connections: Unlimited

**Estimated Usage (10 users):**
- Database: ~10MB (well under limit)
- File storage: ~1GB photos (within limit)
- Bandwidth: ~5GB/month (within limit)
- API calls: ~50K/month (within limit)

**Conclusion:** Free tiers sufficient for 10 users indefinitely

### 5.6 Security Architecture

**Row-Level Security (RLS) Examples:**

```sql
-- Users can only view tasks they created or were assigned
CREATE POLICY "Users can view their tasks"
  ON tasks FOR SELECT
  USING (
    auth.uid() = creator_id OR
    auth.uid() = assignee_id
  );

-- Users can only update their own points through function
CREATE POLICY "Points updated via function only"
  ON profiles FOR UPDATE
  USING (false);  -- Direct updates blocked

-- Partners can only message in active partnerships
CREATE POLICY "Message in active partnerships only"
  ON messages FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM partnerships
      WHERE id = partnership_id
      AND status = 'active'
      AND (user_id = auth.uid() OR partner_id = auth.uid())
    )
  );
```

### 5.7 Third-Party Integrations

**Current (MVP):**
- Supabase (database, auth, storage, realtime)
- Vercel (hosting)
- None others (fully self-contained)

**Future Considerations:**
- Email service (SendGrid, Resend) for transactional emails
- Push notifications (OneSignal, Firebase)
- Error tracking (Sentry)

---

## 6. Scope Definition

### 6.1 In Scope (MVP)

**Core Features:**
- Email/password authentication
- Partnership creation and management (1-to-many)
- Task assignment with points and deadlines
- Photo proof upload and verification
- Habit tracking with violation marking
- Points system with transaction history
- Reward creation and redemption
- Basic text messaging between partners
- Responsive dashboard

**Technical:**
- Next.js frontend + API
- Supabase backend
- Mobile-responsive UI
- Real-time updates for messages
- Row-level security

**User Limit:**
- Hard cap at 10 total users
- No public registration (invite-only or manual user creation)

---

### 6.2 Out of Scope (MVP)

**Features Deferred to Post-MVP:**
- Email notifications (Week 5-6)
- Push notifications (future)
- Recurring tasks (future)
- Group partnerships (3+ people)
- Task templates library
- Habit streak tracking
- Weekly/monthly reports
- Dark mode
- Profile customization (avatars, bios)
- Social features (sharing accomplishments)
- Task comments/discussions
- File attachments in messages
- Voice/video calls
- Integration with other apps (Fitbit, etc.)

**Technical:**
- Comprehensive test coverage (minimal MVP)
- CI/CD pipeline (manual deploy acceptable)
- Advanced monitoring/alerting
- A/B testing framework
- Rate limiting (basic only)
- Advanced caching

**Business:**
- Monetization (subscriptions, ads)
- Public marketing/landing page
- User analytics/tracking
- Terms of Service / Privacy Policy (optional for personal use)
- Customer support system

---

### 6.3 Future Enhancements (Roadmap)

**Phase 2 (Months 2-3):**
- Email notifications for key events
- Recurring tasks (daily, weekly habits)
- Habit streak tracking
- Dark mode
- Enhanced profile pages

**Phase 3 (Months 4-6):**
- Group partnerships (3-4 person teams)
- Task templates and quick assignments
- Weekly summary reports
- Push notifications
- Advanced analytics (charts, trends)

**Phase 4 (If scaling beyond 10 users):**
- Public registration
- Discovery features (find accountability partners)
- Community challenges
- Leaderboards (optional, privacy-preserving)

---

## 7. Implementation Roadmap

### 7.1 Development Phases

**Phase 0: Project Setup (Week 1, Days 1-3)**

**Tasks:**
- Initialize Next.js project with TypeScript
- Set up Tailwind CSS + shadcn/ui
- Create Supabase project
- Configure environment variables
- Set up Git repository and GitHub
- Deploy "Hello World" to Vercel

**Deliverables:**
- Running Next.js app on localhost
- Deployed skeleton to Vercel
- Supabase project created
- Development environment documented

**Success Criteria:**
- Can access deployed URL
- Database connection working
- Development workflow smooth

---

**Phase 1: Authentication & User Management (Week 1, Days 4-7)**

**Tasks:**
- Implement Supabase Auth integration
- Build signup page (email, password, full name)
- Build login page with "forgot password"
- Create protected route middleware
- Build basic profile page
- Create `profiles` table with RLS

**Deliverables:**
- Working signup/login flows
- Session persistence
- Protected dashboard route
- User profile stored in database

**Success Criteria:**
- User can sign up, log in, log out
- Session persists across page refreshes
- Cannot access dashboard without login

**Testing:**
- Manual test: Create 2 test users
- Verify passwords are hashed in database
- Test password reset flow

---

**Phase 2: Partnership Management (Week 2, Days 1-4)**

**Tasks:**
- Create `partnerships` table with RLS
- Build "Find Partner" search UI
- Implement partnership request flow
- Build partnership list page (pending, active)
- Implement accept/decline logic
- Add partnership status to dashboard

**Deliverables:**
- Users can search for each other by email
- Partnership requests sent and received
- Accept/decline functionality
- Active partnerships displayed

**Success Criteria:**
- User A can find User B by email
- User B receives request notification
- Partnership becomes active upon acceptance
- Both users see each other in partners list

**Testing:**
- Create partnership between 2 test users
- Test decline flow
- Verify RLS (User A can't see User C's partnerships)

---

**Phase 3: Points System Foundation (Week 2, Days 5-7)**

**Tasks:**
- Create `points_transactions` table
- Add `points_balance` to profiles
- Build `update_points_balance()` database function
- Create points display component (header widget)
- Build points transaction history page
- Implement transaction type icons

**Deliverables:**
- Points balance tracked per user
- All point changes logged in transactions table
- Points history page shows all activity

**Success Criteria:**
- Points balance starts at 0
- Manual test: Call function to add points, balance updates
- Transaction appears in history

**Testing:**
- Manually call `update_points_balance()` function
- Verify balance cannot go negative
- Check transaction audit trail

---

**Phase 4: Task Assignment & Completion (Week 3-4, 9 days)**

**Tasks:**
- Create `tasks` table with RLS
- Build task creation form
  - Title, description, points, deadline
  - Photo requirement toggle
  - Partnership selector
- Build task list page (with status filters)
- Implement Supabase Storage bucket for photos
- Build photo upload component (camera + gallery)
- Build task completion flow (with/without photo)
- Build task verification flow
  - View photo proof
  - Approve/reject buttons
- Implement auto-expire logic for deadlines
- Integrate with points system (award on verification)
- Add task notifications (assignment, completion, verification)

**Deliverables:**
- Full task lifecycle: create → assign → complete → verify → points awarded
- Photo upload working on mobile
- Task status badges and UI states
- Points awarded on verification

**Success Criteria:**
- User A assigns task to User B
- User B completes with photo
- User A verifies and approves
- User B receives points
- Points transaction logged
- Task appears as "Completed"

**Testing:**
- End-to-end test: Assign task, complete with photo, verify
- Test task without photo requirement
- Test task rejection flow
- Test auto-expire (manually adjust deadline in DB)
- Verify RLS (users can't verify others' tasks)

---

**Phase 5: Habit Tracking (Week 4, Days 3-5)**

**Tasks:**
- Create `habits` and `habit_violations` tables
- Build habit creation form
- Build "My Habits" list page
- Build "Partner Habits" monitoring page
- Implement violation marking flow
  - Optional notes and photo
  - Points deduction
- Integrate with points system (deduct on violation)
- Build habit violation history view
- Add violation notifications

**Deliverables:**
- Users can create habits with penalties
- Partners can mark violations
- Points deducted on violation
- Violation history tracked

**Success Criteria:**
- User A creates habit "No Instagram before bed" (-10 points)
- User B marks violation with note
- User A's points reduced by 10
- Transaction logged
- User A receives notification

**Testing:**
- Create habit and mark violation
- Verify points deducted correctly
- Verify RLS (only partners can mark violations)
- Test deactivate habit

---

**Phase 6: Dashboard & Navigation (Week 5, Days 1-3)**

**Tasks:**
- Build dashboard overview page
  - Points balance widget
  - Tasks summary (assigned, pending verification)
  - Recent activity feed
  - Partnership status
- Build responsive navigation
  - Mobile: Bottom nav bar
  - Desktop: Sidebar
- Implement route highlighting
- Add empty states for all widgets
- Optimize page load performance

**Deliverables:**
- Functional dashboard showing key metrics
- Responsive navigation working on mobile and desktop
- Smooth transitions between pages

**Success Criteria:**
- Dashboard loads all data in <2 seconds
- Navigation works seamlessly on phone and desktop
- Empty states guide new users

**Testing:**
- Test on mobile (375px width)
- Test on desktop (1440px width)
- Test with empty data (new user)
- Test with full data (active user)

---

**Phase 7: Rewards System (Week 5, Days 4-6)**

**Tasks:**
- Create `rewards` and `reward_purchases` tables
- Build reward creation form
- Build rewards catalog page
- Implement purchase flow with confirmation
- Integrate with points system (deduct on purchase)
- Build purchase history page
- Add "can afford" visual indicators

**Deliverables:**
- Users can create and redeem rewards
- Points deducted on redemption
- Purchase history tracked

**Success Criteria:**
- User creates reward "Movie night" (100 points)
- After earning 100+ points, can redeem
- Points deducted, purchase logged
- Success message displayed

**Testing:**
- Create reward with various point costs
- Attempt purchase with insufficient points (should block)
- Verify purchase history

---

**Phase 8: Messaging (Week 5-6, Optional)**

**Tasks:**
- Create `messages` table with RLS
- Build conversation UI (chat interface)
- Implement message sending
- Set up Supabase Realtime subscriptions
- Implement real-time message updates
- Build unread badge counter
- Add read receipts
- Implement message notifications

**Deliverables:**
- Text chat between partners
- Real-time message delivery
- Unread message indicators

**Success Criteria:**
- User A sends message to User B
- User B sees message instantly (within 1s)
- Unread badge appears for User B
- After reading, badge clears

**Testing:**
- Send messages between 2 test users in real-time
- Verify messages only visible to partnership
- Test read receipts
- Test unread counter

---

**Phase 9: Polish & Testing (Week 6)**

**Tasks:**
- Comprehensive manual testing of all flows
- Fix bugs discovered in testing
- Performance optimization (lazy load, code splitting)
- Accessibility audit (keyboard nav, contrast)
- Add loading states and error handling
- Write basic unit tests for utilities
- Improve UI polish (animations, micro-interactions)
- Add email notifications (if time permits)

**Deliverables:**
- Stable, bug-free MVP
- Smooth user experience
- Production-ready deployment

**Success Criteria:**
- All P0 features working end-to-end
- No critical bugs
- Performance metrics met (<2s page load)
- App feels responsive and polished

**Testing:**
- Full regression test of all features
- Cross-browser testing (Chrome, Safari, Firefox)
- Mobile device testing (iOS, Android)
- Accessibility audit with Lighthouse

---

### 7.2 Timeline Overview

**Total Duration: 6 Weeks**

```
Week 1: Project Setup + Auth + Partnerships + Points Foundation
Week 2: Points System + Partnership completion
Week 3: Task Assignment (Part 1)
Week 4: Task Completion/Verification + Habit Tracking
Week 5: Dashboard + Rewards + Messaging (start)
Week 6: Messaging (finish) + Polish + Testing + Deploy
```

**Critical Path:**
1. Auth → Partnerships → Points System → Tasks → Dashboard
2. Everything else depends on this foundation

**Risks to Timeline:**
- Photo upload complexity (Supabase Storage learning curve)
- Real-time subscriptions setup (Supabase Realtime config)
- UI polish taking longer than expected

**Mitigation:**
- Allocate 20% buffer for unknowns
- Defer messaging to post-MVP if needed
- Focus on functionality over aesthetics for MVP

---

### 7.3 Resource Allocation

**Developer Hours:**
- Week 1: 40 hours
- Week 2: 40 hours
- Week 3: 40 hours
- Week 4: 40 hours
- Week 5: 40 hours
- Week 6: 30 hours (testing + buffer)
- **Total: ~230 hours**

**Skills Required:**
- Full-stack JavaScript/TypeScript
- React + Next.js
- PostgreSQL + SQL
- REST API design
- Responsive CSS (Tailwind)
- Basic UI/UX design

**Tools Needed:**
- Code editor (VS Code)
- Browser dev tools
- Supabase dashboard
- Vercel dashboard
- GitHub (version control)
- Figma (optional, for UI mockups)

---

### 7.4 Deployment Strategy

**Development Workflow:**
1. Develop locally on `localhost:3000`
2. Commit to GitHub `main` branch
3. Vercel auto-deploys to production on push
4. Test on production URL
5. Iterate

**Database Migrations:**
1. Write migration SQL in `/supabase/migrations/`
2. Apply via Supabase dashboard SQL editor
3. Test on local Supabase instance first (optional)

**Rollback Plan:**
- Vercel keeps deployment history (instant rollback)
- Database migrations: Manually revert via SQL (rare)

**Launch Plan:**
1. Deploy MVP to Vercel production
2. Create 2 test user accounts
3. Perform full smoke test
4. Invite real users (up to 10 total)
5. Monitor for first 48 hours
6. Collect feedback, iterate

---

## 8. Risk Management

### 8.1 Technical Risks

**RISK-T1: Free Tier Exhaustion**

**Description:** Supabase or Vercel free tier limits exceeded, causing service disruption.

**Likelihood:** Medium (10 users should be safe, but unpredictable usage)

**Impact:** High (app becomes inaccessible)

**Mitigation Strategies:**
1. Implement 10-user hard cap in registration
2. Monitor Supabase dashboard weekly (DB size, storage, API calls)
3. Set up email alerts for 80% usage threshold
4. Optimize image uploads (compress to WebP, max 1920px)
5. Implement query optimization (select specific columns, use indexes)
6. Contingency: Upgrade to Supabase Pro ($25/month) if needed

**Owner:** Developer

**Status:** Monitored

---

**RISK-T2: Photo Upload Performance**

**Description:** Large photo uploads slow down task completion, frustrating users on mobile.

**Likelihood:** Medium

**Impact:** Medium (degrades UX, may cause abandonment)

**Mitigation Strategies:**
1. Client-side image compression before upload (max 5MB → ~1-2MB)
2. Show upload progress bar
3. Implement retry logic for failed uploads
4. Use Supabase Storage CDN for fast retrieval
5. Fallback: Allow task completion without photo if upload fails (with flag)

**Owner:** Developer

**Status:** Addressed in design

---

**RISK-T3: Real-Time Message Latency**

**Description:** Supabase Realtime subscriptions experience high latency or disconnections.

**Likelihood:** Low (Supabase Realtime generally reliable)

**Impact:** Medium (messages delayed, feels unresponsive)

**Mitigation Strategies:**
1. Implement optimistic updates (show sent message immediately)
2. Add reconnection logic if WebSocket drops
3. Display "Connecting..." state when offline
4. Fallback: Poll for new messages every 30s if Realtime fails

**Owner:** Developer

**Status:** Monitored

---

**RISK-T4: Browser Compatibility Issues**

**Description:** App breaks on older browsers or specific mobile devices.

**Likelihood:** Medium

**Impact:** Medium (some users unable to access)

**Mitigation Strategies:**
1. Use Next.js automatic polyfills
2. Test on Chrome, Safari, Firefox, Edge
3. Test on iOS (Safari) and Android (Chrome)
4. Use progressive enhancement (core features work without JS)
5. Display browser compatibility warning for unsupported browsers

**Owner:** Developer

**Status:** Addressed in testing phase

---

**RISK-T5: Data Loss / Corruption**

**Description:** Bug causes data deletion or corruption (e.g., tasks disappearing, points incorrect).

**Likelihood:** Low (with proper testing and RLS)

**Impact:** High (user trust destroyed, data unrecoverable)

**Mitigation Strategies:**
1. Implement database constraints (prevent negative points, enforce foreign keys)
2. Use transactions for multi-step operations (points updates)
3. Supabase automatic daily backups (7-day retention)
4. Manual monthly backup exports to Google Drive
5. Extensive testing of critical paths (task verification, points)
6. Soft deletes where possible (mark as deleted, don't hard delete)

**Owner:** Developer

**Status:** Critical - implement safeguards early

---

### 8.2 User Adoption Risks

**RISK-U1: Low Engagement / Drop-off**

**Description:** Users sign up but don't actively use the app after initial excitement.

**Likelihood:** High (common for accountability apps)

**Impact:** High (app fails to deliver value)

**Mitigation Strategies:**
1. Simplify onboarding (get to first task ASAP)
2. Implement email notifications for key events (partner activity)
3. Add "streaks" or visual progress indicators (gamification)
4. Encourage daily check-ins (morning task review routine)
5. Personal outreach: Check in with users week 1, ask for feedback
6. Add push notifications (post-MVP)

**Owner:** Product Manager

**Status:** High priority post-launch

---

**RISK-U2: Partnership Conflicts**

**Description:** Partners disagree on task verification or habit violations, causing friction.

**Likelihood:** Medium

**Impact:** Medium (partnership ends, users churn)

**Mitigation Strategies:**
1. Clear messaging: "Accountability works best with trust"
2. Easy partnership dissolution (no penalties)
3. Messaging feature for discussing disputes
4. Rejection reason required when declining task verification
5. Optional: Add "contest violation" feature (future)
6. Encourage private resolution (app facilitates, doesn't referee)

**Owner:** Product Manager

**Status:** Monitor user feedback

---

**RISK-U3: Insufficient Partner Participation**

**Description:** One partner is highly active, the other rarely engages (imbalanced accountability).

**Likelihood:** High (Persona: Supportive Sam)

**Impact:** Medium (active user gets frustrated, quits)

**Mitigation Strategies:**
1. Notifications to inactive partner ("Your partner is waiting for verification")
2. Show "last active" timestamp to encourage participation
3. Allow users to have multiple partnerships (find more engaged partner)
4. Email reminders for pending verifications
5. Celebrate partner participation ("Sam verified 3 tasks this week!")

**Owner:** Product Manager

**Status:** Address with notifications

---

**RISK-U4: Reward System Feels Meaningless**

**Description:** Users create rewards but never redeem them, or rewards don't feel motivating.

**Likelihood:** Medium

**Impact:** Low (non-critical feature, users can ignore)

**Mitigation Strategies:**
1. Provide reward creation examples ("Guilt-free cheat meal", "1 hour gaming")
2. Encourage small, frequent rewards (50-100 points) not just big ones
3. Show "You can afford X rewards" on dashboard
4. Celebrate redemptions ("You earned this!")
5. Optional: Allow partners to gift rewards (future)

**Owner:** Product Manager

**Status:** Low priority, defer to user feedback

---

### 8.3 Business/Operational Risks

**RISK-B1: Developer Availability**

**Description:** Solo developer becomes unavailable (illness, life events), halting development.

**Likelihood:** Low

**Impact:** High (project stalled)

**Mitigation Strategies:**
1. Comprehensive documentation (architecture, database, API)
2. Clean, readable code with TypeScript
3. Version control on GitHub (anyone can pick up)
4. Low operational overhead (minimal maintenance needed)
5. Personal project flexibility (no hard deadlines)

**Owner:** Developer

**Status:** Documentation complete

---

**RISK-B2: Feature Creep**

**Description:** Scope expands beyond MVP, delaying launch indefinitely.

**Likelihood:** High (enthusiasm for features)

**Impact:** Medium (delayed launch, never-ending development)

**Mitigation Strategies:**
1. Strict MVP scope definition (this PRD)
2. Feature backlog for post-MVP ideas
3. "MVP" mindset: Ship minimal viable version
4. Time-box development (6 weeks hard stop)
5. Focus on P0 features only, defer P1/P2

**Owner:** Product Manager

**Status:** Actively managed via this PRD

---

**RISK-B3: Security Breach**

**Description:** Attacker gains unauthorized access to user data.

**Likelihood:** Low (small target, strong RLS)

**Impact:** High (privacy violation, trust destroyed)

**Mitigation Strategies:**
1. Supabase Row-Level Security on all tables
2. HTTPS only (Vercel default)
3. Secure password hashing (bcrypt via Supabase Auth)
4. No sensitive data stored (financial info, etc.)
5. Rate limiting on API routes (basic protection)
6. Regular security audits (manual code review)
7. Private app (no public registration reduces attack surface)

**Owner:** Developer

**Status:** Built into architecture

---

### 8.4 Risk Matrix (Prioritization)

| Risk ID | Description | Likelihood | Impact | Priority | Mitigation Status |
|---------|-------------|------------|--------|----------|-------------------|
| RISK-T5 | Data Loss | Low | High | HIGH | In Progress |
| RISK-B3 | Security Breach | Low | High | HIGH | Built-in |
| RISK-T1 | Free Tier Exhaustion | Medium | High | HIGH | Monitored |
| RISK-U1 | Low Engagement | High | High | HIGH | Post-Launch |
| RISK-U2 | Partnership Conflicts | Medium | Medium | MEDIUM | Monitor |
| RISK-U3 | Imbalanced Participation | High | Medium | MEDIUM | Notifications |
| RISK-T2 | Photo Upload Perf | Medium | Medium | MEDIUM | In Design |
| RISK-T4 | Browser Compat | Medium | Medium | MEDIUM | Testing Phase |
| RISK-B2 | Feature Creep | High | Medium | MEDIUM | Active Mgmt |
| RISK-T3 | Realtime Latency | Low | Medium | LOW | Monitor |
| RISK-U4 | Meaningless Rewards | Medium | Low | LOW | User Feedback |
| RISK-B1 | Developer Unavailable | Low | High | LOW | Documentation |

---

## 9. Success Metrics & Validation

### 9.1 Product Success Metrics (KPIs)

**Metric 1: Weekly Active Users (WAU)**

**Definition:** Percentage of registered users who logged in at least once in the past 7 days.

**Target:** 70% WAU after 1 month

**Measurement:**
- Track login events in database
- Query: `SELECT COUNT(DISTINCT user_id) FROM auth.sessions WHERE created_at > NOW() - INTERVAL '7 days'`
- Review weekly

**Why it matters:** Core engagement indicator; shows app is valuable enough for repeated use.

---

**Metric 2: Tasks Completed Per User Per Week**

**Definition:** Average number of tasks marked "Completed" per active user per week.

**Target:** 5+ tasks/user/week

**Measurement:**
- Query: `SELECT AVG(task_count) FROM (SELECT assignee_id, COUNT(*) as task_count FROM tasks WHERE status = 'completed' AND verified_at > NOW() - INTERVAL '7 days' GROUP BY assignee_id)`
- Review weekly

**Why it matters:** Measures core value delivery; high completion rate means users are achieving goals.

---

**Metric 3: Partnership Retention**

**Definition:** Percentage of partnerships still "Active" 30 days after creation.

**Target:** 80% retention at 30 days

**Measurement:**
- Query: `SELECT COUNT(*) as active, (SELECT COUNT(*) FROM partnerships WHERE created_at < NOW() - INTERVAL '30 days') as total FROM partnerships WHERE status = 'active' AND created_at < NOW() - INTERVAL '30 days'`
- Review monthly

**Why it matters:** Partnerships are foundation of the app; low retention indicates product-market fit issues.

---

**Metric 4: Photo Verification Rate**

**Definition:** Percentage of completed tasks that included photo proof.

**Target:** 60%

**Measurement:**
- Query: `SELECT (COUNT(*) FILTER (WHERE photo_url IS NOT NULL) / COUNT(*)::float * 100) as photo_rate FROM tasks WHERE status = 'completed'`
- Review monthly

**Why it matters:** Photo proof increases accountability authenticity; measures feature adoption.

---

**Metric 5: Points Redemption Rate**

**Definition:** Percentage of earned points that have been redeemed for rewards within 90 days.

**Target:** 40%

**Measurement:**
- Query: `SELECT (SUM(CASE WHEN type = 'reward_purchased' THEN ABS(amount) ELSE 0 END) / SUM(CASE WHEN amount > 0 THEN amount ELSE 0 END)::float * 100) as redemption_rate FROM points_transactions WHERE created_at > NOW() - INTERVAL '90 days'`
- Review monthly

**Why it matters:** Indicates whether rewards system is motivating; low rate suggests rewards aren't compelling.

---

### 9.2 Technical Performance Metrics

**Metric 1: Page Load Time (P95)**

**Target:** <2 seconds on 3G connection

**Measurement:** Vercel Analytics (built-in)

**Why it matters:** Slow pages cause abandonment, especially on mobile.

---

**Metric 2: API Response Time (P95)**

**Target:** <500ms

**Measurement:** Vercel serverless function logs

**Why it matters:** Fast API responses make app feel snappy and responsive.

---

**Metric 3: Uptime**

**Target:** 99.5%

**Measurement:** Vercel status page + manual monitoring

**Why it matters:** Reliability builds trust; downtime frustrates users.

---

**Metric 4: Error Rate**

**Target:** <1% of requests

**Measurement:** Vercel logs, browser console errors

**Why it matters:** Errors break user flows, reduce trust.

---

### 9.3 User Satisfaction Metrics (Qualitative)

**Metric 1: User Feedback Score**

**Method:** Weekly check-in messages asking "How's the app working for you? (1-5 stars)"

**Target:** 4+ stars average

**Measurement:** Manual tracking in spreadsheet

**Why it matters:** Direct user sentiment indicator.

---

**Metric 2: Feature Request Volume**

**Method:** Track feature requests in GitHub Issues

**Target:** Prioritize top 3 requested features for post-MVP

**Why it matters:** Shows what users value most, guides roadmap.

---

**Metric 3: Bug Report Volume**

**Method:** Track bugs in GitHub Issues, categorize by severity

**Target:** <5 open critical bugs at any time

**Why it matters:** Quality indicator; too many bugs = unstable product.

---

### 9.4 Validation Plan

**Week 1 Post-Launch:**
- Onboard 2 test users (real partnership)
- Observe their usage patterns
- Conduct 15-min feedback interview
- Identify critical bugs/UX issues

**Week 2-4 Post-Launch:**
- Onboard remaining users (up to 10 total)
- Monitor WAU, task completion daily
- Send weekly "How's it going?" check-in emails
- Fix top 3 reported issues

**Month 2:**
- Review all KPIs against targets
- Conduct user survey (5 questions, Google Forms)
- Analyze drop-off points (which features unused?)
- Decide on post-MVP priorities

**Success Criteria for MVP:**
- 7/10 users active weekly (70% WAU)
- 50+ tasks completed total in first month
- 8/10 partnerships still active at 30 days
- 4+ star average user satisfaction
- Zero critical bugs

**Pivot Triggers:**
- <50% WAU after 1 month → Investigate engagement issues
- <50% partnership retention → Redesign accountability mechanics
- Frequent partnership conflicts → Add dispute resolution features
- Low task completion (<3/week/user) → Simplify task creation, add templates

---

## 10. Appendices

### 10.1 Glossary

**Accountability Partner:** A user who you've partnered with to hold each other accountable.

**Assignment:** The act of creating a task for your partner.

**Habit (Negative):** A behavior you want to avoid (e.g., "scrolling social media before bed").

**Habit Violation:** An instance when you perform a negative habit, marked by your partner.

**Partnership:** A mutual accountability relationship between two users.

**Points Balance:** The current number of points a user has available to spend.

**Points Transaction:** A record of points gained or lost (audit trail).

**Proof (Photo):** An image uploaded to verify task completion.

**Reward:** A self-defined prize that a user can purchase with points.

**Task:** A specific goal assigned by a partner, worth points upon verified completion.

**Verification:** The process where the task creator reviews and approves completion.

---

### 10.2 Open Questions

**Q1:** Should email verification be required for signup?

**Answer:** NO for MVP. Skip to reduce friction. Can add later if spam becomes an issue.

---

**Q2:** How do we prevent abuse (e.g., partners colluding to create fake tasks for points)?

**Answer:** For personal use with trusted friends, this is acceptable risk. No enforcement in MVP. Social contract handles this. Future: Add "public tasks" that others can view for peer pressure.

---

**Q3:** What happens to historical data when a partnership ends?

**Answer:** All data (tasks, messages, violations) is preserved but read-only. Users can still view past activity for personal reflection. New tasks cannot be created in ended partnerships.

---

**Q4:** Should users be able to edit tasks after creation?

**Answer:** YES, but only before the assignee marks it "In Progress". After that, creator can only delete (with assignee notification).

---

**Q5:** Can users adjust points manually (e.g., bonus points for exceptional effort)?

**Answer:** NOT in MVP (abuse potential). Could add "Bonus Points" feature post-MVP where partners can gift points with a note.

---

**Q6:** Should there be a limit on active partnerships per user?

**Answer:** NO hard limit in MVP (1-to-many is core value prop). Monitor usage; if performance issues arise, cap at 5 active partnerships.

---

**Q7:** What if a user forgets to verify their partner's task for days?

**Answer:**
- Send reminder email after 24 hours (post-MVP)
- No auto-verification (undermines accountability)
- Partner can send a message reminder
- Future: Add "Request Verification" button that notifies partner

---

**Q8:** Should points reset monthly or accumulate forever?

**Answer:** Accumulate forever (no reset). This allows users to save up for big rewards. Feels more rewarding than monthly resets which can be demotivating.

---

### 10.3 Design Mockups (Wireframe Descriptions)

**Note:** Full visual mockups not included in PRD, but described here for developer guidance.

**Dashboard (Mobile):**
```
┌─────────────────────────────┐
│  ☰  Partner Accountability  │
├─────────────────────────────┤
│ Points: 247 pts 🔥          │
├─────────────────────────────┤
│ My Tasks (3)                │
│ [Task: 30-min walk] 15pts  │
│  Due: Today 8pm            │
│ [+ View All Tasks]         │
├─────────────────────────────┤
│ Pending Verification (1)    │
│ [Sam: Read before bed]     │
│  [Verify] [Reject]         │
├─────────────────────────────┤
│ Active Partners (2)         │
│ 👤 Sam  [Message]          │
│ 👤 Alex [Message]          │
├─────────────────────────────┤
│ Recent Activity             │
│ +15pts Task verified       │
│ -10pts Habit violation     │
└─────────────────────────────┘
│  [Home][Tasks][Habits]...  │ ← Bottom Nav
└─────────────────────────────┘
```

**Task Creation Form:**
```
┌─────────────────────────────┐
│ ← Back  Create Task         │
├─────────────────────────────┤
│ Assign to:                  │
│ [Dropdown: Sam ▼]          │
├─────────────────────────────┤
│ Task Title *                │
│ [30-minute morning walk]   │
├─────────────────────────────┤
│ Description (optional)      │
│ [Get outside before 9am..] │
├─────────────────────────────┤
│ Points Value * [15] pts    │
│ [Slider: 1 ←→ 100]         │
├─────────────────────────────┤
│ Deadline (optional)         │
│ [📅 Tomorrow] [🕐 9:00 AM] │
├─────────────────────────────┤
│ ☑ Require Photo Proof      │
├─────────────────────────────┤
│     [Cancel] [Assign Task] │
└─────────────────────────────┘
```

**Task Completion (Photo Upload):**
```
┌─────────────────────────────┐
│ ← Back  Complete Task       │
├─────────────────────────────┤
│ 30-minute morning walk      │
│ Worth: 15 points            │
├─────────────────────────────┤
│ Photo Proof Required        │
│ ┌───────────────────────┐   │
│ │                       │   │
│ │   [Camera Icon]       │   │
│ │   Tap to take photo   │   │
│ │   or choose from      │   │
│ │   gallery             │   │
│ └───────────────────────┘   │
├─────────────────────────────┤
│ [Cancel] [Mark Complete]   │
└─────────────────────────────┘
```

**Points Transaction History:**
```
┌─────────────────────────────┐
│ ← Back  Points History      │
├─────────────────────────────┤
│ Current Balance: 247 pts    │
├─────────────────────────────┤
│ Nov 30, 10:00 AM            │
│ ✅ Task Verified            │
│ 30-min morning walk         │
│ +15 pts → Balance: 247      │
├─────────────────────────────┤
│ Nov 29, 11:30 PM            │
│ ❌ Habit Violation          │
│ Instagram before bed        │
│ -10 pts → Balance: 232      │
├─────────────────────────────┤
│ Nov 29, 6:00 PM             │
│ 🎁 Reward Redeemed          │
│ Movie night                 │
│ -100 pts → Balance: 242     │
├─────────────────────────────┤
│ [Load More]                 │
└─────────────────────────────┘
```

---

### 10.4 Technical Dependencies

**Runtime Dependencies:**
```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@supabase/supabase-js": "^2.38.0",
    "@supabase/auth-helpers-nextjs": "^0.8.0",
    "tailwindcss": "^3.3.0",
    "lucide-react": "^0.294.0",
    "swr": "^2.2.0",
    "zod": "^3.22.0",
    "date-fns": "^2.30.0"
  },
  "devDependencies": {
    "typescript": "^5.2.0",
    "@types/react": "^18.2.0",
    "@types/node": "^20.0.0",
    "eslint": "^8.0.0",
    "prettier": "^3.0.0",
    "vitest": "^1.0.0",
    "@playwright/test": "^1.40.0"
  }
}
```

**External Services:**
- Supabase (database, auth, storage, realtime)
- Vercel (hosting, serverless functions)
- Google Fonts (Inter font, optional)

---

### 10.5 References & Resources

**Technical Documentation:**
- Next.js Docs: https://nextjs.org/docs
- Supabase Docs: https://supabase.com/docs
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com
- React Hook Form: https://react-hook-form.com (if needed)

**Related Project Docs:**
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Complete technical architecture
- [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) - Full database design
- [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md) - UI/UX design specifications
- [SECURITY.md](./SECURITY.md) - Security implementation details

**Design Inspiration:**
- Habitica (gamification, points system)
- Strava (social accountability, achievements)
- Todoist (task management simplicity)
- Notion (clean, modern UI)

---

## Document Control

**Version History:**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2025-11-30 | Product Strategy (Claude) | Initial PRD creation |

**Approval:**

| Role | Name | Date | Status |
|------|------|------|--------|
| Product Manager | [Your Name] | 2025-11-30 | ✅ Approved |
| Developer | [Your Name] | 2025-11-30 | ✅ Approved |
| Designer | [Your Name] | 2025-11-30 | ✅ Approved |

**Next Review Date:** After MVP launch (Week 7)

---

**END OF PRD**

---

## Quick Start Guide for Developers

**Before you start coding, make sure you:**

1. ✅ Read this entire PRD
2. ✅ Review ARCHITECTURE.md for technical stack
3. ✅ Review DATABASE_SCHEMA.md for data model
4. ✅ Review DESIGN_SYSTEM.md for UI components
5. ✅ Set up Supabase project
6. ✅ Set up Vercel deployment
7. ✅ Follow Phase 0 setup instructions

**Focus on P0 features first:**
- Authentication
- Partnerships
- Tasks (full cycle)
- Points system
- Dashboard

**Remember:**
- Mobile-first design
- Free tier constraints (10 users, 500MB DB, 2GB storage)
- Simplicity over features
- Ship MVP in 6 weeks, iterate based on feedback

**Questions?** Review "Open Questions" section or document new ones as they arise.

**Good luck! Let's build something people actually use. 🚀**
