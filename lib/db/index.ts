import Database from 'better-sqlite3';
import path from 'path';
import bcrypt from 'bcryptjs';

const dbPath = process.env.DATABASE_PATH || path.join(process.cwd(), 'data.db');
const db = new Database(dbPath);

// Initialize database schema
function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS partnerships (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id_1 INTEGER NOT NULL,
      user_id_2 INTEGER NOT NULL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id_1) REFERENCES users(id),
      FOREIGN KEY (user_id_2) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS partnership_points (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      partnership_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      points INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (partnership_id) REFERENCES partnerships(id) ON DELETE CASCADE,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(partnership_id, user_id)
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      points INTEGER DEFAULT 10,
      deadline DATETIME,
      requires_photo BOOLEAN DEFAULT 0,
      status TEXT DEFAULT 'active',
      created_by INTEGER NOT NULL,
      assigned_to INTEGER NOT NULL,
      partnership_id INTEGER NOT NULL,
      completed_at DATETIME,
      photo_proof_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (created_by) REFERENCES users(id),
      FOREIGN KEY (assigned_to) REFERENCES users(id),
      FOREIGN KEY (partnership_id) REFERENCES partnerships(id)
    );

    CREATE TABLE IF NOT EXISTS habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      points_penalty INTEGER DEFAULT 5,
      user_id INTEGER NOT NULL,
      is_active BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS habit_violations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      habit_id INTEGER NOT NULL,
      violated_by INTEGER NOT NULL,
      marked_by INTEGER NOT NULL,
      partnership_id INTEGER NOT NULL,
      points_deducted INTEGER NOT NULL,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (habit_id) REFERENCES habits(id) ON DELETE CASCADE,
      FOREIGN KEY (violated_by) REFERENCES users(id),
      FOREIGN KEY (marked_by) REFERENCES users(id),
      FOREIGN KEY (partnership_id) REFERENCES partnerships(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS rewards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      points_cost INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      is_available BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS reward_purchases (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reward_id INTEGER NOT NULL,
      redeemed_by INTEGER NOT NULL,
      reward_owner INTEGER NOT NULL,
      partnership_id INTEGER NOT NULL,
      points_spent INTEGER NOT NULL,
      status TEXT DEFAULT 'completed',
      purchased_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (reward_id) REFERENCES rewards(id) ON DELETE CASCADE,
      FOREIGN KEY (redeemed_by) REFERENCES users(id),
      FOREIGN KEY (reward_owner) REFERENCES users(id),
      FOREIGN KEY (partnership_id) REFERENCES partnerships(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      related_id INTEGER,
      related_type TEXT,
      is_read BOOLEAN DEFAULT 0,
      action_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS activity_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      partnership_id INTEGER,
      activity_type TEXT NOT NULL,
      points_change INTEGER DEFAULT 0,
      related_id INTEGER,
      related_type TEXT,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (partnership_id) REFERENCES partnerships(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS user_preferences (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      dashboard_widgets TEXT DEFAULT '["partners","tasks","habits","points-chart","completion-chart","habit-heatmap","stats"]',
      widget_order TEXT DEFAULT '[]',
      collapsed_widgets TEXT DEFAULT '[]',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE(user_id)
    );

    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      partnership_id INTEGER NOT NULL,
      sender_id INTEGER NOT NULL,
      content TEXT NOT NULL,
      is_read BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (partnership_id) REFERENCES partnerships(id),
      FOREIGN KEY (sender_id) REFERENCES users(id)
    );

    CREATE INDEX IF NOT EXISTS idx_partnership_points_lookup ON partnership_points(partnership_id, user_id);
    CREATE INDEX IF NOT EXISTS idx_notifications_user_unread ON notifications(user_id, is_read);
    CREATE INDEX IF NOT EXISTS idx_notifications_created ON notifications(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_habit_violations_partnership ON habit_violations(partnership_id);
    CREATE INDEX IF NOT EXISTS idx_reward_purchases_partnership ON reward_purchases(partnership_id);
    CREATE INDEX IF NOT EXISTS idx_reward_purchases_owner ON reward_purchases(reward_owner);
    CREATE INDEX IF NOT EXISTS idx_activity_log_user ON activity_log(user_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_activity_log_partnership ON activity_log(partnership_id, created_at);
  `);
}

initDb();

// TypeScript Interfaces
export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  created_at: string;
}

export interface Partnership {
  id: number;
  user_id_1: number;
  user_id_2: number;
  status: string;
  created_at: string;
}

export interface PartnershipPoints {
  id: number;
  partnership_id: number;
  user_id: number;
  points: number;
  created_at: string;
  updated_at: string;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  points: number;
  deadline?: string;
  requires_photo: boolean;
  status: string;
  created_by: number;
  assigned_to: number;
  partnership_id: number;
  completed_at?: string;
  photo_proof_url?: string;
  created_at: string;
}

export interface Habit {
  id: number;
  title: string;
  description?: string;
  points_penalty: number;
  user_id: number;
  is_active: boolean;
  created_at: string;
}

export interface HabitViolation {
  id: number;
  habit_id: number;
  violated_by: number;
  marked_by: number;
  partnership_id: number;
  points_deducted: number;
  notes?: string;
  created_at: string;
}

export interface Reward {
  id: number;
  title: string;
  description?: string;
  points_cost: number;
  user_id: number;
  is_available: boolean;
  created_at: string;
}

export interface RewardPurchase {
  id: number;
  reward_id: number;
  redeemed_by: number;
  reward_owner: number;
  partnership_id: number;
  points_spent: number;
  status: string;
  purchased_at: string;
}

export interface Notification {
  id: number;
  user_id: number;
  type: string;
  title: string;
  message: string;
  related_id?: number;
  related_type?: string;
  is_read: boolean;
  action_url?: string;
  created_at: string;
}

export interface ActivityLog {
  id: number;
  user_id: number;
  partnership_id?: number;
  activity_type: string;
  points_change: number;
  related_id?: number;
  related_type?: string;
  description?: string;
  created_at: string;
}

export interface UserPreferences {
  id: number;
  user_id: number;
  dashboard_widgets: string;
  widget_order: string;
  collapsed_widgets: string;
  created_at: string;
  updated_at: string;
}

// ==================== USER FUNCTIONS ====================

export function createUser(username: string, email: string, password: string) {
  const hashedPassword = bcrypt.hashSync(password, 10);
  const stmt = db.prepare('INSERT INTO users (username, email, password) VALUES (?, ?, ?)');
  const result = stmt.run(username, email, hashedPassword);
  return result.lastInsertRowid;
}

export function getUserByEmail(email: string): User | undefined {
  const stmt = db.prepare('SELECT * FROM users WHERE email = ?');
  return stmt.get(email) as User | undefined;
}

export function getUserByUsername(username: string): User | undefined {
  const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
  return stmt.get(username) as User | undefined;
}

export function getUserById(id: number): User | undefined {
  const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
  return stmt.get(id) as User | undefined;
}

export function getUsers(): User[] {
  const stmt = db.prepare('SELECT id, username, email, created_at FROM users');
  return stmt.all() as User[];
}

export function verifyPassword(password: string, hashedPassword: string): boolean {
  return bcrypt.compareSync(password, hashedPassword);
}

// ==================== PARTNERSHIP FUNCTIONS ====================

export function createPartnership(userId1: number, userId2: number) {
  const stmt = db.prepare('INSERT INTO partnerships (user_id_1, user_id_2, status) VALUES (?, ?, ?)');
  const result = stmt.run(userId1, userId2, 'pending');
  return result.lastInsertRowid;
}

export function acceptPartnership(partnershipId: number) {
  const stmt = db.prepare('UPDATE partnerships SET status = ? WHERE id = ?');
  stmt.run('accepted', partnershipId);

  // Initialize points for both users
  const partnership = getPartnershipById(partnershipId);
  if (partnership) {
    initializePartnershipPoints(partnershipId, partnership.user_id_1, partnership.user_id_2);
  }
}

export function getPartnershipById(partnershipId: number): Partnership | undefined {
  const stmt = db.prepare('SELECT * FROM partnerships WHERE id = ?');
  return stmt.get(partnershipId) as Partnership | undefined;
}

export function getPartnerships(userId: number): Partnership[] {
  const stmt = db.prepare(`
    SELECT * FROM partnerships
    WHERE (user_id_1 = ? OR user_id_2 = ?) AND status = 'accepted'
    ORDER BY created_at DESC
  `);
  return stmt.all(userId, userId) as Partnership[];
}

export function getPendingPartnershipRequests(userId: number): Partnership[] {
  const stmt = db.prepare(`
    SELECT * FROM partnerships
    WHERE user_id_2 = ? AND status = 'pending'
    ORDER BY created_at DESC
  `);
  return stmt.all(userId) as Partnership[];
}

export function getPartnershipBetweenUsers(userId1: number, userId2: number): Partnership | undefined {
  const stmt = db.prepare(`
    SELECT * FROM partnerships
    WHERE (user_id_1 = ? AND user_id_2 = ?) OR (user_id_1 = ? AND user_id_2 = ?)
  `);
  return stmt.get(userId1, userId2, userId2, userId1) as Partnership | undefined;
}

export function deletePartnership(partnershipId: number) {
  const stmt = db.prepare('DELETE FROM partnerships WHERE id = ?');
  stmt.run(partnershipId);
}

// ==================== PARTNERSHIP POINTS FUNCTIONS ====================

export function initializePartnershipPoints(partnershipId: number, userId1: number, userId2: number) {
  const stmt = db.prepare(`
    INSERT INTO partnership_points (partnership_id, user_id, points)
    VALUES (?, ?, 0)
  `);

  stmt.run(partnershipId, userId1);
  stmt.run(partnershipId, userId2);
}

export function getPartnershipPoints(partnershipId: number, userId: number): number {
  const stmt = db.prepare(`
    SELECT points FROM partnership_points
    WHERE partnership_id = ? AND user_id = ?
  `);
  const result = stmt.get(partnershipId, userId) as { points: number } | undefined;
  return result?.points ?? 0;
}

export function getAllUserPartnershipPoints(userId: number) {
  const stmt = db.prepare(`
    SELECT
      pp.partnership_id,
      pp.points,
      p.user_id_1,
      p.user_id_2,
      u1.username as partner1_name,
      u2.username as partner2_name
    FROM partnership_points pp
    JOIN partnerships p ON pp.partnership_id = p.id
    JOIN users u1 ON p.user_id_1 = u1.id
    JOIN users u2 ON p.user_id_2 = u2.id
    WHERE pp.user_id = ? AND p.status = 'accepted'
  `);

  const results = stmt.all(userId) as any[];
  return results.map(row => ({
    partnership_id: row.partnership_id,
    points: row.points,
    partner_id: row.user_id_1 === userId ? row.user_id_2 : row.user_id_1,
    partner_name: row.user_id_1 === userId ? row.partner2_name : row.partner1_name,
  }));
}

export function addPartnershipPoints(partnershipId: number, userId: number, pointsDelta: number) {
  const stmt = db.prepare(`
    UPDATE partnership_points
    SET points = points + ?, updated_at = CURRENT_TIMESTAMP
    WHERE partnership_id = ? AND user_id = ?
  `);
  stmt.run(pointsDelta, partnershipId, userId);
}

export function setPartnershipPoints(partnershipId: number, userId: number, newPoints: number) {
  const stmt = db.prepare(`
    UPDATE partnership_points
    SET points = ?, updated_at = CURRENT_TIMESTAMP
    WHERE partnership_id = ? AND user_id = ?
  `);
  stmt.run(newPoints, partnershipId, userId);
}

// ==================== TASK FUNCTIONS ====================

export function createTask(data: {
  title: string;
  description?: string;
  points: number;
  deadline?: string;
  requires_photo: boolean;
  created_by: number;
  assigned_to: number;
  partnership_id: number;
}) {
  const stmt = db.prepare(`
    INSERT INTO tasks (title, description, points, deadline, requires_photo, created_by, assigned_to, partnership_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    data.title,
    data.description,
    data.points,
    data.deadline,
    data.requires_photo ? 1 : 0,
    data.created_by,
    data.assigned_to,
    data.partnership_id
  );
  return result.lastInsertRowid;
}

export function getTasks(userId: number): Task[] {
  const stmt = db.prepare(`
    SELECT * FROM tasks
    WHERE assigned_to = ? OR created_by = ?
    ORDER BY created_at DESC
  `);
  return stmt.all(userId, userId) as Task[];
}

export function getTaskById(id: number): Task | undefined {
  const stmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
  return stmt.get(id) as Task | undefined;
}

export function completeTask(taskId: number, photoProofUrl?: string) {
  const stmt = db.prepare(`
    UPDATE tasks
    SET status = 'completed', completed_at = CURRENT_TIMESTAMP, photo_proof_url = ?
    WHERE id = ?
  `);
  stmt.run(photoProofUrl, taskId);
}

// ==================== HABIT FUNCTIONS ====================

export function createHabit(data: {
  title: string;
  description?: string;
  points_penalty: number;
  user_id: number;
}) {
  const stmt = db.prepare(`
    INSERT INTO habits (title, description, points_penalty, user_id)
    VALUES (?, ?, ?, ?)
  `);
  const result = stmt.run(
    data.title,
    data.description,
    data.points_penalty,
    data.user_id
  );
  return result.lastInsertRowid;
}

export function getUserHabits(userId: number): Habit[] {
  const stmt = db.prepare(`
    SELECT * FROM habits
    WHERE user_id = ? AND is_active = 1
    ORDER BY created_at DESC
  `);
  return stmt.all(userId) as Habit[];
}

export function getPartnerHabits(userId: number) {
  const stmt = db.prepare(`
    SELECT DISTINCT h.*, u.username as user_name
    FROM habits h
    JOIN partnerships p ON (
      (p.user_id_1 = h.user_id AND p.user_id_2 = ?) OR
      (p.user_id_2 = h.user_id AND p.user_id_1 = ?)
    )
    JOIN users u ON h.user_id = u.id
    WHERE p.status = 'accepted' AND h.is_active = 1
    ORDER BY h.created_at DESC
  `);
  return stmt.all(userId, userId);
}

export function getHabitById(id: number): Habit | undefined {
  const stmt = db.prepare('SELECT * FROM habits WHERE id = ?');
  return stmt.get(id) as Habit | undefined;
}

export function createHabitViolation(
  habitId: number,
  violatedBy: number,
  markedBy: number,
  partnershipId: number,
  pointsDeducted: number,
  notes?: string
) {
  const stmt = db.prepare(`
    INSERT INTO habit_violations (habit_id, violated_by, marked_by, partnership_id, points_deducted, notes)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(habitId, violatedBy, markedBy, partnershipId, pointsDeducted, notes);
  return result.lastInsertRowid;
}

// ==================== REWARD FUNCTIONS ====================

export function createReward(data: {
  title: string;
  description?: string;
  points_cost: number;
  user_id: number;
}) {
  const stmt = db.prepare(`
    INSERT INTO rewards (title, description, points_cost, user_id)
    VALUES (?, ?, ?, ?)
  `);
  const result = stmt.run(
    data.title,
    data.description,
    data.points_cost,
    data.user_id
  );
  return result.lastInsertRowid;
}

export function getRewards(userId: number): Reward[] {
  const stmt = db.prepare(`
    SELECT * FROM rewards
    WHERE user_id = ? AND is_available = 1
    ORDER BY created_at DESC
  `);
  return stmt.all(userId) as Reward[];
}

export function getRewardById(id: number): Reward | undefined {
  const stmt = db.prepare('SELECT * FROM rewards WHERE id = ?');
  return stmt.get(id) as Reward | undefined;
}

export function purchaseReward(
  rewardId: number,
  redeemedBy: number,
  rewardOwner: number,
  partnershipId: number,
  pointsSpent: number
) {
  const stmt = db.prepare(`
    INSERT INTO reward_purchases (reward_id, redeemed_by, reward_owner, partnership_id, points_spent)
    VALUES (?, ?, ?, ?, ?)
  `);
  const result = stmt.run(rewardId, redeemedBy, rewardOwner, partnershipId, pointsSpent);
  return result.lastInsertRowid;
}

export function getRewardPurchasesForOwner(userId: number) {
  const stmt = db.prepare(`
    SELECT rp.*, r.title, r.description, u.username as redeemed_by_name
    FROM reward_purchases rp
    JOIN rewards r ON rp.reward_id = r.id
    JOIN users u ON rp.redeemed_by = u.id
    WHERE rp.reward_owner = ?
    ORDER BY rp.purchased_at DESC
  `);
  return stmt.all(userId);
}

export function getRewardPurchasesByRedeemer(userId: number) {
  const stmt = db.prepare(`
    SELECT rp.*, r.title, r.description, u.username as owner_name
    FROM reward_purchases rp
    JOIN rewards r ON rp.reward_id = r.id
    JOIN users u ON rp.reward_owner = u.id
    WHERE rp.redeemed_by = ?
    ORDER BY rp.purchased_at DESC
  `);
  return stmt.all(userId);
}

// ==================== NOTIFICATION FUNCTIONS ====================

export function createNotification(data: {
  user_id: number;
  type: string;
  title: string;
  message: string;
  related_id?: number;
  related_type?: string;
  action_url?: string;
}) {
  const stmt = db.prepare(`
    INSERT INTO notifications (user_id, type, title, message, related_id, related_type, action_url)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    data.user_id,
    data.type,
    data.title,
    data.message,
    data.related_id,
    data.related_type,
    data.action_url
  );
  return result.lastInsertRowid;
}

export function getNotifications(userId: number, limit: number = 50): Notification[] {
  const stmt = db.prepare(`
    SELECT * FROM notifications
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT ?
  `);
  return stmt.all(userId, limit) as Notification[];
}

export function getUnreadNotificationCount(userId: number): number {
  const stmt = db.prepare(`
    SELECT COUNT(*) as count FROM notifications
    WHERE user_id = ? AND is_read = 0
  `);
  const result = stmt.get(userId) as { count: number };
  return result.count;
}

export function markNotificationAsRead(notificationId: number) {
  const stmt = db.prepare(`
    UPDATE notifications
    SET is_read = 1
    WHERE id = ?
  `);
  stmt.run(notificationId);
}

export function markAllNotificationsAsRead(userId: number) {
  const stmt = db.prepare(`
    UPDATE notifications
    SET is_read = 1
    WHERE user_id = ?
  `);
  stmt.run(userId);
}

// ==================== ACTIVITY LOG FUNCTIONS ====================

export function createActivityLog(data: {
  user_id: number;
  partnership_id?: number;
  activity_type: string;
  points_change?: number;
  related_id?: number;
  related_type?: string;
  description?: string;
}) {
  const stmt = db.prepare(`
    INSERT INTO activity_log (user_id, partnership_id, activity_type, points_change, related_id, related_type, description)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    data.user_id,
    data.partnership_id,
    data.activity_type,
    data.points_change ?? 0,
    data.related_id,
    data.related_type,
    data.description
  );
  return result.lastInsertRowid;
}

export function getActivityLog(userId: number, limit: number = 100): ActivityLog[] {
  const stmt = db.prepare(`
    SELECT * FROM activity_log
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT ?
  `);
  return stmt.all(userId, limit) as ActivityLog[];
}

export function getPartnershipActivityLog(partnershipId: number, limit: number = 50): ActivityLog[] {
  const stmt = db.prepare(`
    SELECT * FROM activity_log
    WHERE partnership_id = ?
    ORDER BY created_at DESC
    LIMIT ?
  `);
  return stmt.all(partnershipId, limit) as ActivityLog[];
}

// ==================== USER PREFERENCES FUNCTIONS ====================

export function getUserPreferences(userId: number): UserPreferences | undefined {
  const stmt = db.prepare('SELECT * FROM user_preferences WHERE user_id = ?');
  return stmt.get(userId) as UserPreferences | undefined;
}

export function createUserPreferences(userId: number) {
  const stmt = db.prepare(`
    INSERT INTO user_preferences (user_id)
    VALUES (?)
  `);
  const result = stmt.run(userId);
  return result.lastInsertRowid;
}

export function updateUserPreferences(userId: number, data: {
  dashboard_widgets?: string;
  widget_order?: string;
  collapsed_widgets?: string;
}) {
  const updates: string[] = [];
  const values: any[] = [];

  if (data.dashboard_widgets !== undefined) {
    updates.push('dashboard_widgets = ?');
    values.push(data.dashboard_widgets);
  }
  if (data.widget_order !== undefined) {
    updates.push('widget_order = ?');
    values.push(data.widget_order);
  }
  if (data.collapsed_widgets !== undefined) {
    updates.push('collapsed_widgets = ?');
    values.push(data.collapsed_widgets);
  }

  if (updates.length === 0) return;

  updates.push('updated_at = CURRENT_TIMESTAMP');
  values.push(userId);

  const stmt = db.prepare(`
    UPDATE user_preferences
    SET ${updates.join(', ')}
    WHERE user_id = ?
  `);
  stmt.run(...values);
}

// ==================== MESSAGE FUNCTIONS ====================

export function createMessage(partnershipId: number, senderId: number, content: string) {
  const stmt = db.prepare(`
    INSERT INTO messages (partnership_id, sender_id, content)
    VALUES (?, ?, ?)
  `);
  const result = stmt.run(partnershipId, senderId, content);
  return result.lastInsertRowid;
}

export interface Message {
  id: number;
  partnership_id: number;
  sender_id: number;
  content: string;
  is_read: boolean;
  created_at: string;
}

export function getMessages(partnershipId: number): Message[] {
  const stmt = db.prepare(`
    SELECT * FROM messages
    WHERE partnership_id = ?
    ORDER BY created_at ASC
  `);
  return stmt.all(partnershipId) as Message[];
}

// Daily point changes and actual violations feed the dashboard without sample data.
export function getDashboardHistory(userId: number) {
  const changes = db.prepare(`
    SELECT date(a.created_at) AS date, a.partnership_id, SUM(a.points_change) AS delta
    FROM activity_log a JOIN partnerships p ON p.id = a.partnership_id
    WHERE a.user_id = ? AND p.status = 'accepted'
    GROUP BY date(a.created_at), a.partnership_id ORDER BY date(a.created_at)
  `).all(userId) as Array<{ date: string; partnership_id: number; delta: number }>;
  const totals: Record<string, number> = {};
  const days = new Map<string, { date: string; [key: string]: number | string }>();
  for (const row of changes) {
    const key = `partnership_${row.partnership_id}`;
    totals[key] = (totals[key] || 0) + row.delta;
    days.set(row.date, { date: row.date, ...totals });
  }
  const violations = db.prepare(`
    SELECT date(created_at) AS date, COUNT(*) AS count FROM habit_violations
    WHERE violated_by = ? GROUP BY date(created_at) ORDER BY date(created_at)
  `).all(userId) as Array<{ date: string; count: number }>;
  return { points: [...days.values()], violations };
}

export default db;
