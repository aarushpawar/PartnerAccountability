import Database from 'better-sqlite3';
import path from 'path';
import bcrypt from 'bcryptjs';

const dbPath = path.join(process.cwd(), 'data.db');
const db = new Database(dbPath);

// Initialize database schema
function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      points INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS partnerships (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id_1 INTEGER NOT NULL,
      user_id_2 INTEGER NOT NULL,
      status TEXT DEFAULT 'accepted',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id_1) REFERENCES users(id),
      FOREIGN KEY (user_id_2) REFERENCES users(id)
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
      created_by INTEGER NOT NULL,
      assigned_to INTEGER NOT NULL,
      partnership_id INTEGER NOT NULL,
      is_active BOOLEAN DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (created_by) REFERENCES users(id),
      FOREIGN KEY (assigned_to) REFERENCES users(id),
      FOREIGN KEY (partnership_id) REFERENCES partnerships(id)
    );

    CREATE TABLE IF NOT EXISTS habit_violations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      habit_id INTEGER NOT NULL,
      violated_by INTEGER NOT NULL,
      marked_by INTEGER NOT NULL,
      points_deducted INTEGER NOT NULL,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (habit_id) REFERENCES habits(id),
      FOREIGN KEY (violated_by) REFERENCES users(id),
      FOREIGN KEY (marked_by) REFERENCES users(id)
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
      user_id INTEGER NOT NULL,
      points_spent INTEGER NOT NULL,
      purchased_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (reward_id) REFERENCES rewards(id),
      FOREIGN KEY (user_id) REFERENCES users(id)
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
  `);
}

initDb();

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  points: number;
  created_at: string;
}

export interface Partnership {
  id: number;
  user_id_1: number;
  user_id_2: number;
  status: string;
  created_at: string;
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

// User functions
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
  const stmt = db.prepare('SELECT id, username, email, points, created_at FROM users');
  return stmt.all() as User[];
}

export function verifyPassword(password: string, hashedPassword: string): boolean {
  return bcrypt.compareSync(password, hashedPassword);
}

export function updateUserPoints(userId: number, newPoints: number) {
  const stmt = db.prepare('UPDATE users SET points = ? WHERE id = ?');
  stmt.run(newPoints, userId);
}

export function addUserPoints(userId: number, pointsChange: number) {
  const stmt = db.prepare('UPDATE users SET points = points + ? WHERE id = ?');
  stmt.run(pointsChange, userId);
}

// Partnership functions
export function createPartnership(userId1: number, userId2: number) {
  const stmt = db.prepare('INSERT INTO partnerships (user_id_1, user_id_2) VALUES (?, ?)');
  const result = stmt.run(userId1, userId2);
  return result.lastInsertRowid;
}

export function getPartnerships(userId: number): Partnership[] {
  const stmt = db.prepare(`
    SELECT * FROM partnerships
    WHERE (user_id_1 = ? OR user_id_2 = ?) AND status = 'accepted'
  `);
  return stmt.all(userId, userId) as Partnership[];
}

export function getPartnershipBetweenUsers(userId1: number, userId2: number): Partnership | undefined {
  const stmt = db.prepare(`
    SELECT * FROM partnerships
    WHERE (user_id_1 = ? AND user_id_2 = ?) OR (user_id_1 = ? AND user_id_2 = ?)
  `);
  return stmt.get(userId1, userId2, userId2, userId1) as Partnership | undefined;
}

// Task functions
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

// Habit functions
export function createHabit(data: {
  title: string;
  description?: string;
  points_penalty: number;
  created_by: number;
  assigned_to: number;
  partnership_id: number;
}) {
  const stmt = db.prepare(`
    INSERT INTO habits (title, description, points_penalty, created_by, assigned_to, partnership_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    data.title,
    data.description,
    data.points_penalty,
    data.created_by,
    data.assigned_to,
    data.partnership_id
  );
  return result.lastInsertRowid;
}

export function getHabits(userId: number) {
  const stmt = db.prepare(`
    SELECT * FROM habits
    WHERE (assigned_to = ? OR created_by = ?) AND is_active = 1
    ORDER BY created_at DESC
  `);
  return stmt.all(userId, userId);
}

export function getHabitById(id: number) {
  const stmt = db.prepare('SELECT * FROM habits WHERE id = ?');
  return stmt.get(id);
}

export function createHabitViolation(habitId: number, violatedBy: number, markedBy: number, pointsDeducted: number, notes?: string) {
  const stmt = db.prepare(`
    INSERT INTO habit_violations (habit_id, violated_by, marked_by, points_deducted, notes)
    VALUES (?, ?, ?, ?, ?)
  `);
  const result = stmt.run(habitId, violatedBy, markedBy, pointsDeducted, notes);
  return result.lastInsertRowid;
}

// Reward functions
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

export function getRewards(userId: number) {
  const stmt = db.prepare(`
    SELECT * FROM rewards
    WHERE user_id = ? AND is_available = 1
    ORDER BY created_at DESC
  `);
  return stmt.all(userId);
}

export function purchaseReward(rewardId: number, userId: number, pointsSpent: number) {
  const stmt = db.prepare(`
    INSERT INTO reward_purchases (reward_id, user_id, points_spent)
    VALUES (?, ?, ?)
  `);
  const result = stmt.run(rewardId, userId, pointsSpent);
  return result.lastInsertRowid;
}

export function getRewardById(id: number) {
  const stmt = db.prepare('SELECT * FROM rewards WHERE id = ?');
  return stmt.get(id);
}

export function getRewardPurchases(userId: number) {
  const stmt = db.prepare(`
    SELECT rp.*, r.title, r.description
    FROM reward_purchases rp
    JOIN rewards r ON rp.reward_id = r.id
    WHERE rp.user_id = ?
    ORDER BY rp.purchased_at DESC
  `);
  return stmt.all(userId);
}

// Message functions
export function createMessage(partnershipId: number, senderId: number, content: string) {
  const stmt = db.prepare(`
    INSERT INTO messages (partnership_id, sender_id, content)
    VALUES (?, ?, ?)
  `);
  const result = stmt.run(partnershipId, senderId, content);
  return result.lastInsertRowid;
}

export function getMessages(partnershipId: number) {
  const stmt = db.prepare(`
    SELECT * FROM messages
    WHERE partnership_id = ?
    ORDER BY created_at ASC
  `);
  return stmt.all(partnershipId);
}

export default db;
