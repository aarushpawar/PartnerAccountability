# Partner Accountability App

A habit tracking and task management app for accountability partners. Track progress, earn partnership-specific points, and stay motivated together.

## Features

- **Partnership-specific points** - Separate point balances with each partner
- **Task management** - Partners assign tasks with points and deadlines
- **Habit tracking** - Create habits to avoid, partners monitor violations
- **Rewards system** - Redeem partners' rewards with earned points
- **Notifications** - Stay updated on completions, violations, and requests
- **Rich dashboard** - Visualizations, quick actions, and progress tracking

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: SQLite with better-sqlite3
- **Styling**: Tailwind CSS
- **Auth**: Cookie-based sessions
- **Language**: TypeScript

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── api/               # API routes
│   ├── auth/              # Login/signup pages
│   ├── dashboard/         # Main dashboard with widgets
│   ├── habits/            # Habit tracking
│   ├── tasks/             # Task management
│   ├── rewards/           # Rewards system
│   ├── partners/          # Partner management
│   └── notifications/     # Notification center
├── lib/
│   ├── db/               # Database layer
│   └── auth.ts           # Auth utilities
└── components/           # Reusable UI components
```

## Key Concepts

- **Partnerships**: Users form partnerships with separate point balances
- **Tasks**: Partners assign tasks that award partnership-specific points
- **Habits**: Users create personal habits; partners can mark violations
- **Rewards**: Users create rewards that partners redeem with points
- **Activity Log**: Historical data powers dashboard visualizations

## Development

```bash
# Build for production
npm run build

# Start production server
npm start
```

Database file (`data.db`) is created automatically. Delete it to reset all data.

## License

Private project
