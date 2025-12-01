# Security Architecture

## Overview

This document outlines the comprehensive security architecture for the Partner Accountability application, covering authentication, authorization, data protection, and security best practices.

## Security Principles

1. **Defense in Depth**: Multiple layers of security controls
2. **Least Privilege**: Users access only what they need
3. **Zero Trust**: Verify every request, trust nothing by default
4. **Secure by Default**: Security enabled out of the box
5. **Privacy First**: Minimal data collection, user data ownership

## 1. Authentication Architecture

### 1.1 Supabase Auth Implementation

**Authentication Flow:**

```
1. User Registration
   Browser → Supabase Auth (POST /auth/signup)
   ├─ Email validation
   ├─ Password strength check (min 8 chars)
   ├─ Create auth.users record
   ├─ Trigger creates public.profiles record
   └─ Send email verification (optional for MVP)

2. User Login
   Browser → Supabase Auth (POST /auth/signin)
   ├─ Validate credentials
   ├─ Generate JWT access token (1 hour expiry)
   ├─ Generate refresh token (30 days expiry)
   ├─ Set secure HTTP-only cookies
   └─ Return session

3. Token Refresh
   Browser → Supabase Auth (POST /auth/refresh)
   ├─ Validate refresh token
   ├─ Generate new access token
   └─ Update session

4. Logout
   Browser → Supabase Auth (POST /auth/signout)
   ├─ Invalidate tokens
   └─ Clear cookies
```

### 1.2 JWT Token Structure

```json
{
  "aud": "authenticated",
  "exp": 1234567890,
  "sub": "user-uuid",
  "email": "user@example.com",
  "role": "authenticated",
  "session_id": "session-uuid"
}
```

### 1.3 Session Management

**Storage:**
- Access token: Memory (React state/context)
- Refresh token: HTTP-only secure cookie
- Session expiry: 1 hour (access token), 30 days (refresh token)

**Security Measures:**
- Automatic token refresh via SWR middleware
- Logout on token expiration
- Single device session (can be extended to multi-device)

### 1.4 Password Policy

**Requirements:**
- Minimum 8 characters
- At least one number
- At least one special character (recommended, not enforced)
- No common passwords (Supabase validates)
- Password hashing: bcrypt (handled by Supabase)

**Password Reset Flow:**
```
1. User requests reset
   Browser → Supabase Auth (POST /auth/reset-password)
   Sends email with reset link

2. User clicks link
   Redirects to app with token
   Browser → App reset page

3. User submits new password
   Browser → Supabase Auth (POST /auth/update-password)
   Updates password hash
```

## 2. Authorization Architecture

### 2.1 Row-Level Security (RLS)

**Overview:**
PostgreSQL RLS enforces data access at the database level, preventing unauthorized access even if API logic is bypassed.

**RLS Policy Pattern:**

```sql
-- Read: User can view their own data and partner data
CREATE POLICY "policy_name"
  ON table_name FOR SELECT
  USING (
    auth.uid() = user_id OR
    auth.uid() IN (SELECT partner_id FROM partnerships WHERE user_id = table_name.user_id)
  );

-- Write: User can only modify their own data
CREATE POLICY "policy_name"
  ON table_name FOR INSERT/UPDATE/DELETE
  WITH CHECK (auth.uid() = user_id);
```

### 2.2 Authorization Matrix

| Resource | Create | Read | Update | Delete |
|----------|--------|------|--------|--------|
| **Profile** | Self (auto) | All users | Self only | N/A |
| **Partnership** | Self → Partner | Both parties | Both parties | Both parties |
| **Task** | Creator (for partner) | Creator + Assignee | Creator + Assignee | Creator only |
| **Habit** | Self | Self + Partner | Self | Self |
| **Habit Violation** | Partner only | Self + Partner | N/A | N/A |
| **Reward** | Self | Self | Self | Self |
| **Reward Purchase** | Self | Self | N/A | N/A |
| **Message** | Self (in partnership) | Both parties | Read status only | N/A |
| **Points Transaction** | System only | Self | N/A | N/A |

### 2.3 API Route Authorization

**Middleware Pattern:**

```typescript
// lib/auth/middleware.ts
export async function requireAuth(request: Request) {
  const supabase = createServerClient();
  const { data: { session }, error } = await supabase.auth.getSession();

  if (error || !session) {
    return Response.json(
      { success: false, error: { code: 'UNAUTHORIZED', message: 'Authentication required' } },
      { status: 401 }
    );
  }

  return session.user;
}

// Usage in API route
export async function POST(request: Request) {
  const user = await requireAuth(request);
  if (user instanceof Response) return user; // Error response

  // Continue with authorized logic
}
```

**Partnership Validation:**

```typescript
// Verify users are partners before allowing actions
async function verifyPartnership(userId: string, partnerId: string): Promise<boolean> {
  const { data } = await supabase
    .from('partnerships')
    .select('id')
    .eq('status', 'active')
    .or(`and(user_id.eq.${userId},partner_id.eq.${partnerId}),and(user_id.eq.${partnerId},partner_id.eq.${userId})`)
    .single();

  return !!data;
}
```

### 2.4 Resource Ownership Validation

Before any update/delete operation:

```typescript
// Verify user owns the resource
const { data } = await supabase
  .from('tasks')
  .select('creator_id')
  .eq('id', taskId)
  .single();

if (data.creator_id !== user.id) {
  return Response.json(
    { success: false, error: { code: 'FORBIDDEN', message: 'Access denied' } },
    { status: 403 }
  );
}
```

## 3. Data Protection

### 3.1 Data Encryption

**In Transit:**
- TLS 1.3 for all connections (enforced by Vercel and Supabase)
- HTTPS only (HTTP redirects to HTTPS)
- Secure WebSocket (WSS) for real-time subscriptions

**At Rest:**
- Database: AES-256 encryption (Supabase default)
- File storage: AES-256 encryption (Supabase Storage)
- Backups: Encrypted (Supabase managed)

**Application Level:**
- Passwords: bcrypt with salt (handled by Supabase Auth)
- JWT tokens: Signed with HS256
- Sensitive data: No additional encryption needed (small scale, minimal PII)

### 3.2 Data Privacy

**Data Collection:**
- Email address (required for auth)
- Full name (optional)
- Avatar URL (optional)
- User-generated content (tasks, messages, etc.)

**Data Sharing:**
- User data shared only with accepted partners
- Public tasks opt-in only
- No third-party data sharing
- No analytics tracking (can add privacy-preserving analytics later)

**Data Deletion:**
- Users can delete their account
- Cascade deletion removes all user data
- Partnerships and shared data handled gracefully

### 3.3 PII Protection

**Minimal PII Collection:**
- Email: Required for authentication only
- Name: Optional, user-provided
- No phone numbers, addresses, or payment info

**PII Access:**
- Profiles visible to all users (for partnership creation)
- Can implement privacy settings in future (hide profile from non-partners)

## 4. API Security

### 4.1 Input Validation

**Validation Strategy:**
- Use Zod for runtime type checking and validation
- Validate all inputs before processing
- Sanitize user inputs to prevent injection

**Example Validation Schema:**

```typescript
import { z } from 'zod';

const createTaskSchema = z.object({
  partnershipId: z.string().uuid(),
  assigneeId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  points: z.number().int().positive().max(1000),
  deadline: z.string().datetime().optional(),
  isPublic: z.boolean().default(false)
});

// Usage
const validatedData = createTaskSchema.parse(requestBody);
```

**Validation Rules:**
- UUIDs for all IDs
- String length limits
- Positive numbers for points
- Valid datetime formats
- Boolean flags
- Enum values for status fields

### 4.2 Rate Limiting

**Implementation:**

```typescript
// lib/security/rate-limit.ts
import { LRUCache } from 'lru-cache';

type RateLimitOptions = {
  interval: number;
  uniqueTokenPerInterval: number;
};

export function rateLimit(options: RateLimitOptions) {
  const tokenCache = new LRUCache({
    max: options.uniqueTokenPerInterval,
    ttl: options.interval,
  });

  return {
    check: (userId: string, limit: number) => {
      const tokenCount = (tokenCache.get(userId) as number) || 0;
      if (tokenCount >= limit) {
        return false;
      }
      tokenCache.set(userId, tokenCount + 1);
      return true;
    }
  };
}

// Usage in API route
const limiter = rateLimit({
  interval: 60 * 1000, // 1 minute
  uniqueTokenPerInterval: 500
});

export async function POST(request: Request) {
  const user = await requireAuth(request);
  if (user instanceof Response) return user;

  if (!limiter.check(user.id, 100)) {
    return Response.json(
      { success: false, error: { code: 'RATE_LIMIT_EXCEEDED', message: 'Too many requests' } },
      { status: 429 }
    );
  }

  // Continue with request
}
```

**Rate Limits:**
- General API: 100 requests/minute per user
- Message sending: 20 messages/minute per user
- File uploads: 10 uploads/minute per user
- Authentication: 5 attempts/minute per IP

### 4.3 CORS Configuration

```typescript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
          { key: 'Access-Control-Allow-Origin', value: process.env.NEXT_PUBLIC_APP_URL },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,PATCH,DELETE,OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Authorization, Content-Type' },
        ],
      },
    ];
  },
};
```

**Policy:**
- Allow credentials (for cookies)
- Restrict origin to app domain only
- Limit methods to required verbs
- Allow necessary headers only

### 4.4 CSRF Protection

**Strategy:**
- Supabase Auth handles CSRF tokens automatically
- SameSite cookie attribute set to 'lax'
- No additional CSRF tokens needed for API routes (JWT-based auth)

**Cookie Configuration:**

```typescript
{
  httpOnly: true,
  secure: true, // HTTPS only
  sameSite: 'lax',
  maxAge: 60 * 60 * 24 * 30 // 30 days
}
```

### 4.5 SQL Injection Prevention

**Protection Layers:**
1. **Supabase Client:** Parameterized queries by default
2. **RLS Policies:** Database-level access control
3. **Input Validation:** Zod schemas validate types

**Safe Query Pattern:**

```typescript
// SAFE: Parameterized query
const { data } = await supabase
  .from('tasks')
  .select('*')
  .eq('id', taskId); // Parameter binding

// UNSAFE: Never do this
// const { data } = await supabase.rpc('raw_sql', {
//   sql: `SELECT * FROM tasks WHERE id = '${taskId}'` // SQL injection risk
// });
```

### 4.6 XSS Prevention

**Mitigation:**
- React automatically escapes output (dangerouslySetInnerHTML avoided)
- Content Security Policy (CSP) headers
- Input sanitization for user-generated content

**CSP Configuration:**

```typescript
// next.config.js
{
  key: 'Content-Security-Policy',
  value: [
    "default-src 'self'",
    "script-src 'self' 'unsafe-eval' 'unsafe-inline'", // Next.js requires unsafe-inline
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self'",
    "connect-src 'self' https://*.supabase.co wss://*.supabase.co",
    "frame-ancestors 'none'",
  ].join('; ')
}
```

## 5. File Upload Security

### 5.1 Upload Validation

**File Type Restrictions:**
- Allowed: image/jpeg, image/png, image/webp
- Max size: 5MB per file
- Validate MIME type and file extension
- Verify file signature (magic bytes)

**Implementation:**

```typescript
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

function validateFile(file: File): { valid: boolean; error?: string } {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return { valid: false, error: 'Invalid file type. Only JPEG, PNG, and WebP allowed.' };
  }

  if (file.size > MAX_SIZE) {
    return { valid: false, error: 'File too large. Maximum size is 5MB.' };
  }

  return { valid: true };
}
```

### 5.2 Upload Flow

```
1. Client-side validation
   Browser validates file type and size

2. Generate signed upload URL
   Browser → API → Supabase Storage
   Returns time-limited upload URL (5 minutes)

3. Direct upload to Supabase Storage
   Browser → Supabase Storage (presigned URL)
   Uploads file directly, bypassing API

4. Image processing
   Supabase Storage automatically:
   ├─ Scans for malware (paid tier)
   ├─ Generates thumbnails
   └─ Converts to WebP

5. Save URL to database
   Browser → API
   Saves public URL in task/violation record
```

### 5.3 Storage Security

**Bucket Configuration:**
- Public bucket for task photos (read-only)
- RLS policies restrict upload/delete
- File paths include user ID and UUID
- No directory listing enabled

**RLS Policy for Storage:**

```sql
-- Allow users to upload to their own folder
CREATE POLICY "Users can upload own files"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'task-photos' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- Allow public read access
CREATE POLICY "Public read access"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'task-photos');

-- Allow users to delete their own files
CREATE POLICY "Users can delete own files"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'task-photos' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );
```

### 5.4 Malware Protection

**Free Tier:**
- Client-side file type validation
- MIME type checking
- File extension validation
- File size limits

**Paid Tier (if upgraded):**
- Supabase Storage malware scanning
- Automatic virus detection
- Quarantine suspicious files

## 6. Real-time Security

### 6.1 WebSocket Security

**Connection:**
- WSS (WebSocket Secure) only
- Authentication via JWT token
- Connection established only after auth

**Supabase Realtime Policies:**

```typescript
// Subscribe to messages in user's partnerships only
const channel = supabase
  .channel('messages')
  .on(
    'postgres_changes',
    {
      event: 'INSERT',
      schema: 'public',
      table: 'messages',
      filter: `partnership_id=eq.${partnershipId}` // RLS enforced
    },
    (payload) => handleNewMessage(payload)
  )
  .subscribe();
```

**RLS Enforcement:**
- All realtime subscriptions respect RLS policies
- Users only receive updates for data they can access
- No bypass of authorization rules

## 7. Logging & Monitoring

### 7.1 Security Event Logging

**Events to Log:**
- Failed login attempts
- Password reset requests
- Account creation
- File uploads
- Unusual API activity
- Rate limit violations

**Log Storage:**
- Vercel logs (basic tier)
- Can integrate Sentry for production errors

**Example:**

```typescript
// lib/security/audit-log.ts
export function logSecurityEvent(event: {
  type: 'auth_failure' | 'rate_limit' | 'unauthorized_access';
  userId?: string;
  ip?: string;
  details: string;
}) {
  console.error('[SECURITY]', {
    timestamp: new Date().toISOString(),
    ...event
  });

  // In production, send to monitoring service
  // if (process.env.NODE_ENV === 'production') {
  //   sentry.captureMessage(event.details, {
  //     level: 'warning',
  //     tags: { type: event.type }
  //   });
  // }
}
```

### 7.2 Monitoring Alerts

**Critical Alerts:**
- Multiple failed login attempts from same IP
- Unusual spike in API requests
- Database connection errors
- File upload failures

**Tools:**
- Vercel dashboard for deployment and function logs
- Supabase dashboard for database and auth logs
- Can add Sentry for error tracking (free tier: 5,000 events/month)

## 8. Incident Response

### 8.1 Security Incident Playbook

**1. Compromised Account:**
```
1. Force logout user (revoke refresh token)
2. Require password reset
3. Audit recent activity
4. Notify user via email
```

**2. Data Breach Attempt:**
```
1. Review Supabase logs for unauthorized access
2. Check RLS policies are enforced
3. Rotate JWT signing secret if needed
4. Notify affected users
```

**3. DDoS Attack:**
```
1. Vercel automatically mitigates
2. Enable rate limiting if not already active
3. Monitor bandwidth usage
4. Consider adding Cloudflare (free tier)
```

### 8.2 Backup & Recovery

**Automated Backups:**
- Supabase: Daily automated backups (7-day retention)
- Database: Point-in-time recovery available (paid tier)

**Manual Backup Schedule:**
- Weekly database export via Supabase dashboard
- Store exports in Google Drive
- Test restore procedure quarterly

**Recovery Time Objective (RTO):** 4 hours
**Recovery Point Objective (RPO):** 24 hours (daily backups)

## 9. Compliance & Privacy

### 9.1 GDPR Compliance (if applicable)

**User Rights:**
- Right to access: API endpoint to export user data
- Right to deletion: Account deletion removes all data
- Right to rectification: Users can update their profile
- Data portability: JSON export of user data

**Implementation:**

```typescript
// app/api/users/export/route.ts
export async function GET(request: Request) {
  const user = await requireAuth(request);
  if (user instanceof Response) return user;

  // Export all user data
  const [profile, tasks, habits, rewards, messages, transactions] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('tasks').select('*').or(`creator_id.eq.${user.id},assignee_id.eq.${user.id}`),
    supabase.from('habits').select('*').eq('user_id', user.id),
    supabase.from('rewards').select('*').eq('user_id', user.id),
    supabase.from('messages').select('*').eq('sender_id', user.id),
    supabase.from('points_transactions').select('*').eq('user_id', user.id)
  ]);

  return Response.json({
    success: true,
    data: {
      profile: profile.data,
      tasks: tasks.data,
      habits: habits.data,
      rewards: rewards.data,
      messages: messages.data,
      transactions: transactions.data,
      exportedAt: new Date().toISOString()
    }
  });
}
```

### 9.2 Terms of Service & Privacy Policy

For personal use (~10 users), formal policies are optional but recommended:

**Minimal Privacy Policy:**
- Data collected (email, name, user-generated content)
- How data is used (app functionality only)
- Data sharing (only with accepted partners)
- Data retention (until account deletion)
- User rights (access, deletion, export)
- Contact information for privacy concerns

**Terms of Service:**
- Acceptable use policy
- User responsibilities
- Service availability (best effort, no SLA)
- Limitation of liability
- Account termination conditions

## 10. Security Checklist

### Pre-Launch Security Audit

- [ ] All API routes require authentication
- [ ] RLS policies enabled on all tables
- [ ] Input validation on all endpoints
- [ ] Rate limiting implemented
- [ ] File upload restrictions enforced
- [ ] HTTPS enforced (HTTP redirects)
- [ ] CSP headers configured
- [ ] CORS properly restricted
- [ ] Sensitive data encrypted at rest and in transit
- [ ] Error messages don't leak sensitive info
- [ ] Audit logging implemented
- [ ] Backup strategy tested
- [ ] Password policy enforced
- [ ] JWT tokens properly validated
- [ ] Dependencies up to date (no known vulnerabilities)

### Ongoing Security Maintenance

**Weekly:**
- [ ] Review Vercel logs for errors
- [ ] Check Supabase database usage

**Monthly:**
- [ ] Update npm dependencies
- [ ] Review security logs
- [ ] Test backup restoration

**Quarterly:**
- [ ] Security audit of new features
- [ ] Penetration testing (basic manual testing)
- [ ] Review and update RLS policies

## 11. Security Best Practices for Development

### 11.1 Environment Variables

**Never commit:**
- Supabase API keys
- JWT secrets
- Database credentials
- Any sensitive configuration

**Use .env.local for development:**
```bash
# .env.local (gitignored)
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_ROLE_KEY=xxx (never expose to client)
```

**Use Vercel environment variables for production**

### 11.2 Secure Coding Practices

**DO:**
- Validate all inputs
- Use parameterized queries
- Escape user outputs
- Log security events
- Handle errors gracefully (don't expose stack traces)
- Use TypeScript for type safety
- Keep dependencies updated

**DON'T:**
- Trust user input
- Expose sensitive errors to users
- Store secrets in code
- Disable security features (RLS, CORS, CSP)
- Use eval() or dangerouslySetInnerHTML
- Commit .env files
- Use deprecated dependencies

### 11.3 Code Review Security Checklist

Before merging any PR:
- [ ] Authentication checks on new API routes
- [ ] Authorization logic reviewed
- [ ] Input validation present
- [ ] No sensitive data in logs
- [ ] No hardcoded secrets
- [ ] SQL injection risks mitigated
- [ ] XSS risks mitigated
- [ ] Error handling doesn't leak info

---

Document Version: 1.0
Last Updated: 2025-11-30
Author: Full-Stack Architect (Claude)
