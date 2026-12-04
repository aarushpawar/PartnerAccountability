# Partner Accountability

Turn shared goals into partner-assigned tasks, habit penalties, and rewards with a separate point balance for each partnership.

![Dashboard showing a synthetic partnership, tasks, habit tracking, and point history](docs/dashboard.png)

## Verified demo

A production-mode run with synthetic accounts completed the full request-to-reward workflow. These are demo outcomes, not user adoption or performance claims. The screenshot above uses this data.

| Result | Observed |
| --- | ---: |
| Accounts / accepted partnerships | 2 / 1 |
| Completed / pending tasks | 2 / 1 |
| Points earned from tasks | 40 |
| Habit penalty / reward cost | 5 / 25 |
| Remaining partnership balance | 10 |

Source: [generated demo results](docs/demo-results.json). Reproduce with `npm run demo`. The integration suite has **13 passing tests**, covering authorization, point accounting, concurrent completion, account switching, and page rendering.

## How it works

Send a partnership request and let the recipient accept it. Partners assign tasks to each other; only the assignee can complete a task and collect its points. Photo-required tasks ask for an HTTP(S) image URL. Partners can record violations of each other's habits and offer rewards redeemable against their shared partnership balance. Messages stay within accepted partnerships.

```mermaid
flowchart LR
    A[Request and accept partnership] --> B[Assign and complete tasks]
    B --> C[Partnership point balance]
    D[Partner records habit violation] --> C
    C --> E[Redeem partner reward]
    B --> F[Activity log and notifications]
    D --> F
    E --> F
    F --> G[Dashboard charts]
```

Point changes, their activity records, and notifications are written in SQLite transactions. Balances cannot fall below zero, and task completion awards points once. The dashboard uses stored activity rather than sample chart data. Passwords are bcrypt hashes; cookies carry random session tokens whose hashes and expiry are checked in the database. Multiple signed-in accounts can be switched or removed from the device.

## Quickstart

Use **Node.js 22** and npm. No Python, external database service, API key, or environment file is needed to run the app.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Sign up, then add another account from the dashboard account menu to try a partnership. Accept the request from Notifications on the recipient's account, then assign tasks and create habits or rewards.

On this Windows PC, use PowerShell with the installed Node 22 runtime and the `.cmd` npm entry point:

```powershell
$env:PATH = 'C:\Users\Owner\tools\node22;' + $env:PATH
node --version
# Dependencies are already installed here; no network access is required to run.
npm.cmd run dev
```

The native `better-sqlite3` dependency needs a Node-compatible binary. If changing Node versions, reinstall dependencies using Node 22. Windows source builds may require Python and Visual Studio C++ Build Tools when a prebuilt binary is unavailable.

### Production and checks

```sh
npm run lint
npm test
npm start
```

`lint` generates Next.js route types and runs strict TypeScript checking. `test` builds the production app and runs the Node integration suite against a real HTTP server and a fresh SQLite database. After the build, `start` serves the production app on port 3000. GitHub Actions runs the same lint and test commands on pushes and pull requests using Node 22 on Ubuntu.

### Reproduce the screenshot and results

```sh
npm run demo
```

This builds the app, creates synthetic accounts `AlexDemo` and `SamDemo` (password: `demo-password`), and prints a local URL with an available port. Open that URL and log in. Each demo uses a fresh database under ignored `.local/`; it also regenerates `docs/demo-results.json`. Stop it with Ctrl+C.

Optional screenshot capture uses Python 3.12, Playwright, and an installed Microsoft Edge. With the demo still running, pass its printed URL:

```sh
python scripts/screenshot.py http://127.0.0.1:PORT
```

The script saves `docs/dashboard.png`, checks the account menu and mobile overflow, and fails on browser exceptions. These capture dependencies are separate from the app and CI; Playwright is already installed on the development PC.

## Data and scope

The app automatically creates local `data.db`. Keep it private: it contains accounts, messages, and activity. It is ignored by Git, along with SQLite sidecar files, local demo databases, and caches. Back up the database before moving it. To use another location, set `DATABASE_PATH` to a file in an existing directory. Builds use an in-memory database and tests use isolated files, so neither opens personal `data.db`.

This is a single-server portfolio app. Live messaging refreshes by polling. Photo proof stores an image URL; it does not upload or verify images. Dashboard point history groups activity by UTC day. Public hosting would need deployment-specific rate limiting, account recovery, and database backup operations; those are outside the local demo. Dependency updates were not attempted in the offline development environment.

## Tech stack

Next.js App Router, React, TypeScript, SQLite (`better-sqlite3`), bcryptjs, Tailwind CSS, Recharts, React Hook Form, and Zod. Tests use Node's built-in test runner.

## Project structure

```text
app/
  api/                 Authentication and workflow endpoints
  auth/                Login and signup
  dashboard/           Summary cards, charts, and account switcher
  tasks/ habits/       Task assignments and habit tracking
  partners/ rewards/   Partnership management and reward redemption
  messages/            Partnership conversations
  notifications/       Requests and activity notifications
lib/
  auth.ts              Database-backed sessions and saved accounts
  db/index.ts          Schema, queries, and activity aggregation
tests/                Production HTTP integration tests and server helpers
scripts/               Isolated build, synthetic demo, and screenshot capture
docs/                  Real demo screenshot and generated results
.github/workflows/     CI checks
```

## License

[MIT](LICENSE).
