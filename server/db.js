// Database SQLite, dùng thư viện có sẵn trong Node nên không phải cài thêm gì.
import { mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

// Không để database trong thư mục dự án: OneDrive đồng bộ file đang ghi dở có thể làm hỏng dữ liệu.
const DATA_DIR = process.env.DATA_DIR ||
  join(process.env.LOCALAPPDATA || join(homedir(), '.local', 'share'), 'HannisEnglish');
mkdirSync(DATA_DIR, { recursive: true });
export const DB_FILE = join(DATA_DIR, 'hanni.db');

const db = new DatabaseSync(DB_FILE);
// FULL: ghi hẳn xuống đĩa rồi mới báo xong, nên tắt ngang app không làm hỏng database.
// WAL và busy_timeout: phần mềm khác xem được file trong lúc app đang chạy.
db.exec(`
PRAGMA journal_mode = WAL;
PRAGMA synchronous = FULL;
PRAGMA busy_timeout = 5000;
-- Hồ sơ, nhật ký bài làm, sổ tay, lịch tuần, sao của bé. Mỗi dòng là một mục, data là JSON.
CREATE TABLE IF NOT EXISTS documents (
  collection TEXT NOT NULL,
  id TEXT NOT NULL,
  data TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (collection, id)
);
-- Trạng thái đang học của từng hồ sơ: bài viết nháp, trình độ, bài đã học…
CREATE TABLE IF NOT EXISTS app_state (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);`);

export const all = (sql, ...params) => db.prepare(sql).all(...params);
export const run = (sql, ...params) => db.prepare(sql).run(...params);
