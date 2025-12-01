# API Documentation

## Overview

This document provides complete API documentation for the Partner Accountability application. All endpoints follow RESTful conventions and return JSON responses.

## Base URL

```
Development: http://localhost:3000/api
Production: https://your-app.vercel.app/api
```

## Authentication

All API endpoints (except public ones) require authentication via Supabase JWT token.

### Headers

```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

### Getting the Token

The token is automatically managed by Supabase client. For manual API calls:

```javascript
const { data: { session } } = await supabase.auth.getSession();
const token = session?.access_token;
```

## Standard Response Format

### Success Response

```json
{
  "success": true,
  "data": {
    // Response data
  },
  "meta": {
    "timestamp": "2025-11-30T12:00:00Z",
    "pagination": { // Optional
      "page": 1,
      "limit": 20,
      "total": 100
    }
  }
}
```

### Error Response

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": {} // Optional, additional context
  }
}
```

### HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful GET, PATCH requests |
| 201 | Created | Successful POST (resource created) |
| 204 | No Content | Successful DELETE |
| 400 | Bad Request | Validation error, malformed request |
| 401 | Unauthorized | Missing or invalid auth token |
| 403 | Forbidden | Valid token but insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Server error |

## Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| `UNAUTHORIZED` | 401 | Not authenticated |
| `FORBIDDEN` | 403 | Not authorized to access resource |
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 400 | Input validation failed |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |
| `INSUFFICIENT_POINTS` | 400 | Not enough points for operation |
| `PARTNERSHIP_NOT_ACTIVE` | 400 | Partnership is not active |
| `DUPLICATE_REQUEST` | 409 | Resource already exists |
| `INTERNAL_ERROR` | 500 | Server error |

## Endpoints

### Authentication

#### Get Current Session

```
GET /api/auth/session
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@example.com",
      "full_name": "John Doe",
      "avatar_url": "https://...",
      "points_balance": 100
    }
  }
}
```

#### Update Profile

```
PATCH /api/auth/profile
```

**Request Body:**
```json
{
  "full_name": "John Doe",
  "avatar_url": "https://..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "avatar_url": "https://...",
    "points_balance": 100,
    "updated_at": "2025-11-30T12:00:00Z"
  }
}
```

### Users

#### Get User by ID

```
GET /api/users/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "full_name": "John Doe",
    "avatar_url": "https://...",
    "points_balance": 100
  }
}
```

#### Search Users

```
GET /api/users/search?query=john
```

**Query Parameters:**
- `query` (required): Search term (min 2 characters)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "email": "john@example.com",
      "full_name": "John Doe",
      "avatar_url": "https://..."
    }
  ]
}
```

#### Export User Data (GDPR)

```
GET /api/users/export
```

**Response:**
```json
{
  "success": true,
  "data": {
    "profile": { /* user profile */ },
    "tasks": [ /* user tasks */ ],
    "habits": [ /* user habits */ ],
    "rewards": [ /* user rewards */ ],
    "messages": [ /* user messages */ ],
    "transactions": [ /* points transactions */ ],
    "exportedAt": "2025-11-30T12:00:00Z"
  }
}
```

### Partnerships

#### List Partnerships

```
GET /api/partnerships?status=active
```

**Query Parameters:**
- `status` (optional): Filter by status (`pending`, `active`, `declined`, `ended`)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "partner_id": "uuid",
      "status": "active",
      "partner": {
        "id": "uuid",
        "full_name": "Jane Smith",
        "avatar_url": "https://..."
      },
      "requested_at": "2025-11-20T12:00:00Z",
      "accepted_at": "2025-11-21T12:00:00Z"
    }
  ]
}
```

#### Create Partnership Request

```
POST /api/partnerships
```

**Request Body:**
```json
{
  "partner_id": "uuid"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "partner_id": "uuid",
    "status": "pending",
    "requested_at": "2025-11-30T12:00:00Z"
  }
}
```

#### Accept Partnership Request

```
POST /api/partnerships/:id/accept
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "status": "active",
    "accepted_at": "2025-11-30T12:00:00Z"
  }
}
```

#### Get Partnership Details

```
GET /api/partnerships/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "partner_id": "uuid",
    "status": "active",
    "user": {
      "id": "uuid",
      "full_name": "John Doe",
      "avatar_url": "https://..."
    },
    "partner": {
      "id": "uuid",
      "full_name": "Jane Smith",
      "avatar_url": "https://..."
    },
    "accepted_at": "2025-11-21T12:00:00Z"
  }
}
```

#### Delete Partnership

```
DELETE /api/partnerships/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Partnership ended successfully"
  }
}
```

### Tasks

#### List Tasks

```
GET /api/tasks?assignee_id=uuid&status=pending&is_public=true
```

**Query Parameters:**
- `assignee_id` (optional): Filter by assignee
- `creator_id` (optional): Filter by creator
- `status` (optional): Filter by status
- `is_public` (optional): Filter public tasks
- `partnership_id` (optional): Filter by partnership
- `limit` (optional): Number of results (default: 20, max: 100)
- `offset` (optional): Pagination offset

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "partnership_id": "uuid",
      "creator_id": "uuid",
      "assignee_id": "uuid",
      "title": "Complete workout",
      "description": "30 minutes cardio",
      "points": 10,
      "deadline": "2025-12-01T18:00:00Z",
      "status": "pending",
      "photo_url": null,
      "is_public": false,
      "created_at": "2025-11-30T12:00:00Z",
      "creator": {
        "full_name": "John Doe",
        "avatar_url": "https://..."
      },
      "assignee": {
        "full_name": "Jane Smith",
        "avatar_url": "https://..."
      }
    }
  ],
  "meta": {
    "pagination": {
      "limit": 20,
      "offset": 0,
      "total": 45
    }
  }
}
```

#### Create Task

```
POST /api/tasks
```

**Request Body:**
```json
{
  "partnership_id": "uuid",
  "assignee_id": "uuid",
  "title": "Complete workout",
  "description": "30 minutes cardio",
  "points": 10,
  "deadline": "2025-12-01T18:00:00Z",
  "is_public": false
}
```

**Validation:**
- `title`: 1-200 characters (required)
- `description`: Max 2000 characters (optional)
- `points`: Positive integer, max 1000 (required)
- `deadline`: Valid ISO 8601 datetime (optional)
- `is_public`: Boolean (default: false)

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "partnership_id": "uuid",
    "creator_id": "uuid",
    "assignee_id": "uuid",
    "title": "Complete workout",
    "description": "30 minutes cardio",
    "points": 10,
    "deadline": "2025-12-01T18:00:00Z",
    "status": "pending",
    "is_public": false,
    "created_at": "2025-11-30T12:00:00Z"
  }
}
```

#### Get Task Details

```
GET /api/tasks/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "partnership_id": "uuid",
    "creator_id": "uuid",
    "assignee_id": "uuid",
    "title": "Complete workout",
    "description": "30 minutes cardio",
    "points": 10,
    "deadline": "2025-12-01T18:00:00Z",
    "status": "completed",
    "photo_url": "https://...",
    "completed_at": "2025-11-30T18:00:00Z",
    "verified_at": "2025-11-30T19:00:00Z",
    "is_public": false,
    "creator": { /* creator details */ },
    "assignee": { /* assignee details */ }
  }
}
```

#### Update Task

```
PATCH /api/tasks/:id
```

**Request Body:**
```json
{
  "title": "Updated title",
  "description": "Updated description",
  "points": 15,
  "deadline": "2025-12-02T18:00:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    // Updated task object
  }
}
```

#### Mark Task Complete

```
POST /api/tasks/:id/complete
```

**Request Body:**
```json
{
  "photo_url": "https://..." // Optional
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "status": "pending_verification",
    "completed_at": "2025-11-30T18:00:00Z",
    "photo_url": "https://..."
  }
}
```

#### Verify Task Completion

```
POST /api/tasks/:id/verify
```

**Request Body:**
```json
{
  "approved": true
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "task": {
      "id": "uuid",
      "status": "completed",
      "verified_at": "2025-11-30T19:00:00Z"
    },
    "points_awarded": 10
  }
}
```

#### Delete Task

```
DELETE /api/tasks/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Task deleted successfully"
  }
}
```

### Habits

#### List Habits

```
GET /api/habits?user_id=uuid&is_active=true
```

**Query Parameters:**
- `user_id` (optional): Filter by user
- `partnership_id` (optional): Filter by partnership
- `is_active` (optional): Filter by active status

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "partnership_id": "uuid",
      "name": "No social media",
      "description": "Avoid social media during work hours",
      "points_penalty": 5,
      "is_active": true,
      "created_at": "2025-11-30T12:00:00Z",
      "user": {
        "full_name": "John Doe"
      }
    }
  ]
}
```

#### Create Habit

```
POST /api/habits
```

**Request Body:**
```json
{
  "partnership_id": "uuid", // Optional
  "name": "No social media",
  "description": "Avoid social media during work hours",
  "points_penalty": 5
}
```

**Validation:**
- `name`: 1-100 characters (required)
- `description`: Max 500 characters (optional)
- `points_penalty`: Positive integer, max 100 (required)

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "partnership_id": "uuid",
    "name": "No social media",
    "description": "Avoid social media during work hours",
    "points_penalty": 5,
    "is_active": true,
    "created_at": "2025-11-30T12:00:00Z"
  }
}
```

#### Update Habit

```
PATCH /api/habits/:id
```

**Request Body:**
```json
{
  "name": "Updated name",
  "description": "Updated description",
  "points_penalty": 10,
  "is_active": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    // Updated habit object
  }
}
```

#### Delete Habit

```
DELETE /api/habits/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Habit deleted successfully"
  }
}
```

#### Log Habit Violation

```
POST /api/habits/violations
```

**Request Body:**
```json
{
  "habit_id": "uuid",
  "user_id": "uuid",
  "partnership_id": "uuid",
  "notes": "Caught on social media at 2pm",
  "photo_url": "https://..." // Optional
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "violation": {
      "id": "uuid",
      "habit_id": "uuid",
      "user_id": "uuid",
      "marked_by_user_id": "uuid",
      "partnership_id": "uuid",
      "notes": "Caught on social media at 2pm",
      "points_deducted": 5,
      "photo_url": "https://...",
      "violated_at": "2025-11-30T14:00:00Z"
    },
    "new_balance": 95
  }
}
```

### Rewards

#### List Rewards

```
GET /api/rewards?is_active=true
```

**Query Parameters:**
- `is_active` (optional): Filter by active status

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "name": "Movie night",
      "description": "Watch a movie guilt-free",
      "points_cost": 50,
      "is_active": true,
      "created_at": "2025-11-30T12:00:00Z"
    }
  ]
}
```

#### Create Reward

```
POST /api/rewards
```

**Request Body:**
```json
{
  "name": "Movie night",
  "description": "Watch a movie guilt-free",
  "points_cost": 50
}
```

**Validation:**
- `name`: 1-100 characters (required)
- `description`: Max 500 characters (optional)
- `points_cost`: Positive integer, max 10000 (required)

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "name": "Movie night",
    "description": "Watch a movie guilt-free",
    "points_cost": 50,
    "is_active": true,
    "created_at": "2025-11-30T12:00:00Z"
  }
}
```

#### Update Reward

```
PATCH /api/rewards/:id
```

**Request Body:**
```json
{
  "name": "Updated name",
  "description": "Updated description",
  "points_cost": 60,
  "is_active": false
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    // Updated reward object
  }
}
```

#### Delete Reward

```
DELETE /api/rewards/:id
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Reward deleted successfully"
  }
}
```

#### Redeem Reward

```
POST /api/rewards/:id/redeem
```

**Response:**
```json
{
  "success": true,
  "data": {
    "purchase": {
      "id": "uuid",
      "reward_id": "uuid",
      "user_id": "uuid",
      "reward_name": "Movie night",
      "points_spent": 50,
      "purchased_at": "2025-11-30T19:00:00Z"
    },
    "new_balance": 50
  }
}
```

**Error Response (Insufficient Points):**
```json
{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_POINTS",
    "message": "Not enough points to redeem this reward",
    "details": {
      "required": 50,
      "available": 30
    }
  }
}
```

### Messages

#### Get Conversation History

```
GET /api/messages/:partnershipId?limit=50&offset=0
```

**Query Parameters:**
- `limit` (optional): Number of messages (default: 50, max: 100)
- `offset` (optional): Pagination offset

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "partnership_id": "uuid",
      "sender_id": "uuid",
      "content": "Hey, did you complete your task?",
      "is_read": true,
      "read_at": "2025-11-30T15:00:00Z",
      "sent_at": "2025-11-30T14:00:00Z",
      "sender": {
        "full_name": "John Doe",
        "avatar_url": "https://..."
      }
    }
  ],
  "meta": {
    "pagination": {
      "limit": 50,
      "offset": 0,
      "total": 120
    }
  }
}
```

#### Send Message

```
POST /api/messages
```

**Request Body:**
```json
{
  "partnership_id": "uuid",
  "content": "Hey, did you complete your task?"
}
```

**Validation:**
- `content`: 1-1000 characters (required)

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "partnership_id": "uuid",
    "sender_id": "uuid",
    "content": "Hey, did you complete your task?",
    "is_read": false,
    "sent_at": "2025-11-30T14:00:00Z"
  }
}
```

#### Mark Messages as Read

```
POST /api/messages/read
```

**Request Body:**
```json
{
  "partnership_id": "uuid"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "messages_marked": 5
  }
}
```

### Points

#### Get Points Balance

```
GET /api/points/balance
```

**Response:**
```json
{
  "success": true,
  "data": {
    "balance": 100,
    "total_earned": 250,
    "total_spent": 150,
    "total_lost": 0
  }
}
```

#### Get Points History

```
GET /api/points/history?limit=20&offset=0
```

**Query Parameters:**
- `type` (optional): Filter by transaction type
- `limit` (optional): Number of results (default: 20, max: 100)
- `offset` (optional): Pagination offset

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "user_id": "uuid",
      "type": "task_completed",
      "amount": 10,
      "balance_after": 110,
      "description": "Completed task: Complete workout",
      "task_id": "uuid",
      "created_at": "2025-11-30T19:00:00Z"
    },
    {
      "id": "uuid",
      "user_id": "uuid",
      "type": "habit_violation",
      "amount": -5,
      "balance_after": 100,
      "description": "Habit violation: No social media",
      "habit_violation_id": "uuid",
      "created_at": "2025-11-30T14:00:00Z"
    }
  ],
  "meta": {
    "pagination": {
      "limit": 20,
      "offset": 0,
      "total": 75
    }
  }
}
```

### Storage

#### Generate Upload URL

```
POST /api/storage/upload-url
```

**Request Body:**
```json
{
  "filename": "task-photo.jpg",
  "content_type": "image/jpeg",
  "file_size": 1024000
}
```

**Validation:**
- `content_type`: Must be `image/jpeg`, `image/png`, or `image/webp`
- `file_size`: Max 5MB (5242880 bytes)

**Response:**
```json
{
  "success": true,
  "data": {
    "upload_url": "https://...", // Presigned URL, valid for 5 minutes
    "public_url": "https://...", // Public CDN URL after upload
    "expires_at": "2025-11-30T14:05:00Z"
  }
}
```

**Upload Flow:**
```javascript
// 1. Get upload URL
const { data } = await fetch('/api/storage/upload-url', {
  method: 'POST',
  body: JSON.stringify({
    filename: file.name,
    content_type: file.type,
    file_size: file.size
  })
});

// 2. Upload directly to storage
await fetch(data.upload_url, {
  method: 'PUT',
  body: file,
  headers: { 'Content-Type': file.type }
});

// 3. Use public_url in task/violation record
```

## Rate Limits

| Endpoint | Limit | Window |
|----------|-------|--------|
| All endpoints | 100 requests | 1 minute |
| POST /api/messages | 20 requests | 1 minute |
| POST /api/storage/upload-url | 10 requests | 1 minute |
| POST /api/auth/* | 5 requests | 1 minute |

**Rate Limit Response:**
```json
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Please try again later.",
    "details": {
      "retry_after": 30 // Seconds until limit resets
    }
  }
}
```

## Real-time Subscriptions

For real-time updates, use Supabase Realtime instead of polling:

```javascript
// Subscribe to new messages
const channel = supabase
  .channel('messages')
  .on(
    'postgres_changes',
    {
      event: 'INSERT',
      schema: 'public',
      table: 'messages',
      filter: `partnership_id=eq.${partnershipId}`
    },
    (payload) => {
      console.log('New message:', payload.new);
    }
  )
  .subscribe();

// Subscribe to task updates
const taskChannel = supabase
  .channel('tasks')
  .on(
    'postgres_changes',
    {
      event: 'UPDATE',
      schema: 'public',
      table: 'tasks',
      filter: `assignee_id=eq.${userId}`
    },
    (payload) => {
      console.log('Task updated:', payload.new);
    }
  )
  .subscribe();
```

## Pagination

All list endpoints support pagination:

```
GET /api/tasks?limit=20&offset=40
```

**Response includes meta:**
```json
{
  "meta": {
    "pagination": {
      "limit": 20,
      "offset": 40,
      "total": 150
    }
  }
}
```

**Calculate pages:**
```javascript
const currentPage = Math.floor(offset / limit) + 1;
const totalPages = Math.ceil(total / limit);
const hasNextPage = offset + limit < total;
const hasPrevPage = offset > 0;
```

## Client Example (React)

```typescript
import { useState } from 'react';

async function createTask(data: CreateTaskInput) {
  const response = await fetch('/api/tasks', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${session.access_token}`
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error.message);
  }

  return response.json();
}

// Usage in component
function CreateTaskForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData) {
    setLoading(true);
    setError(null);

    try {
      const result = await createTask(formData);
      console.log('Task created:', result.data);
      // Handle success (show toast, redirect, etc.)
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      {error && <div className="error">{error}</div>}
      <button disabled={loading}>
        {loading ? 'Creating...' : 'Create Task'}
      </button>
    </form>
  );
}
```

## Testing API Endpoints

### Using cURL

```bash
# Get current session
curl -X GET http://localhost:3000/api/auth/session \
  -H "Authorization: Bearer YOUR_TOKEN"

# Create task
curl -X POST http://localhost:3000/api/tasks \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "partnership_id": "uuid",
    "assignee_id": "uuid",
    "title": "Test task",
    "points": 10
  }'
```

### Using Postman

1. Create new request
2. Set method and URL
3. Add headers:
   - `Authorization: Bearer <token>`
   - `Content-Type: application/json`
4. Add request body (for POST/PATCH)
5. Send request

### Using VS Code REST Client

```http
### Get Session
GET http://localhost:3000/api/auth/session
Authorization: Bearer {{token}}

### Create Task
POST http://localhost:3000/api/tasks
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "partnership_id": "uuid",
  "assignee_id": "uuid",
  "title": "Test task",
  "points": 10
}
```

---

Document Version: 1.0
Last Updated: 2025-11-30
Author: Full-Stack Architect (Claude)
