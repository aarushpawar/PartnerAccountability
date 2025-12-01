# Partner Accountability App

A simple web app for keeping each other accountable through tasks, points, and rewards. Built with Next.js and SQLite - completely self-contained with **zero external dependencies or accounts required**.

## Features

✅ **User Authentication** - Simple local authentication (no external services)
✅ **Partnership System** - Connect with friends to become accountability partners
✅ **Task Management** - Assign tasks to partners with points and deadlines
✅ **Points System** - Earn points by completing tasks
🚧 **Habits Tracking** - Track habits to avoid (coming soon)
🚧 **Rewards** - Redeem points for custom rewards (coming soon)
🚧 **Messaging** - Chat with your partners (coming soon)

## Tech Stack

- **Next.js 15+** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **SQLite** (better-sqlite3) - Local database
- **bcryptjs** - Password hashing
- **React Hook Form + Zod** - Form handling and validation

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd partner-accountability
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   ```
   http://localhost:3000
   ```

That's it! No accounts to create, no API keys to configure, no external services to set up.

## How to Use

### 1. Create an Account
- Go to the signup page
- Enter a username, email, and password
- You'll be automatically logged in

### 2. Add a Partner
- From the dashboard, click "Partners"
- Select a user from the dropdown
- Click "Add Partner"

### 3. Create Tasks
- Click "Tasks" from the dashboard
- Click "+ Create Task"
- Fill in the task details:
  - Choose which partner to assign it to
  - Set a title and description
  - Set point value
  - Optionally set a deadline
- Click "Create Task"

### 4. Complete Tasks
- View your assigned tasks on the Tasks page
- Click "Mark Complete" when finished
- Points are automatically awarded!

### 5. Track Your Progress
- View your current points on the dashboard
- See your task completion history
- Monitor upcoming deadlines

## Project Structure

```
partner-accountability/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── partners/     # Partnership endpoints
│   │   └── tasks/        # Task endpoints
│   ├── auth/             # Login/Signup pages
│   ├── dashboard/        # Main dashboard
│   ├── partners/         # Partner management
│   ├── tasks/            # Task management
│   ├── habits/           # Habit tracking (placeholder)
│   ├── rewards/          # Rewards system (placeholder)
│   └── messages/         # Messaging (placeholder)
├── components/            # React components
├── lib/                   # Utilities
│   ├── db/               # Database functions
│   └── auth.ts           # Auth utilities
├── data.db               # SQLite database (created automatically)
└── package.json
```

## Database Schema

The app automatically creates the following tables:

- **users** - User accounts and points
- **partnerships** - Connections between users
- **tasks** - Assigned tasks with points and deadlines
- **habits** - Habits to avoid (for future use)
- **habit_violations** - Recorded violations (for future use)
- **rewards** - Custom rewards (for future use)
- **reward_purchases** - Redemption history (for future use)
- **messages** - Chat messages (for future use)

All data is stored locally in `data.db` (SQLite file).

## Development

### Build for Production
```bash
npm run build
npm start
```

### Database Location
The SQLite database is stored at the project root as `data.db`. This file is automatically created on first run.

To reset the database, simply delete `data.db` and restart the server.

## Security Notes

- Passwords are hashed using bcryptjs
- Session cookies are httpOnly and secure
- Basic input validation on all forms
- **Note:** This is a simple app for personal/small group use. For production use with sensitive data, additional security measures would be recommended.

## Limitations

- **Local only** - Database is stored locally (not suitable for deployment without modifications)
- **Single server** - Designed for running on one machine
- **No real-time** - Task updates require page refresh
- **No email** - Password reset not available (delete user from DB if needed)

## Future Enhancements

Planned features for future versions:

- [ ] Habit tracking with violation penalties
- [ ] Rewards system with point redemption
- [ ] Messaging between partners
- [ ] Photo proof uploads for tasks
- [ ] Public task marketplace
- [ ] Task categories and tags
- [ ] Email notifications
- [ ] Mobile-responsive improvements
- [ ] Dark mode
- [ ] Export/import data

## Troubleshooting

**Port 3000 already in use:**
```bash
# Use a different port
PORT=3001 npm run dev
```

**Database locked error:**
- Make sure only one instance of the app is running
- Delete `data.db-shm` and `data.db-wal` files if they exist

**Can't log in:**
- Make sure you're using the correct email and password
- Passwords are case-sensitive
- Try creating a new account

## Contributing

This is a personal project, but suggestions and improvements are welcome! Feel free to fork and modify for your own use.

## License

ISC

---

Built with ❤️ for accountability and personal growth
