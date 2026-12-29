// Server: phát trang web và lưu dữ liệu vào database.
import express from 'express';
import { exec } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DB_FILE, all, run } from './db.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT) || 3000;
const url = `http://localhost:${PORT}`;
const app = express();

// Server chưa có đăng nhập, nên chỉ nhận yêu cầu từ chính máy này.
app.use((req, res, next) =>
  ['localhost', '127.0.0.1'].includes(req.hostname) ? next() : res.status(403).end());

/* ---------- API ---------- */
const api = express.Router();
api.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  // Chỉ nhận JSON khi ghi, để trang web khác không gửi lén dữ liệu vào đây được.
  if (req.method === 'PUT' && !req.is('application/json')) return res.status(415).end();
  next();
});
api.use(express.json({ limit: '20mb' }));

const now = () => new Date().toISOString();
const isText = (x, max) => typeof x === 'string' && x.length > 0 && x.length <= max;

api.get('/state', (req, res) => {
  res.json(Object.fromEntries(all('SELECT key, value FROM app_state').map(r => [r.key, r.value])));
});

api.put('/state', (req, res) => {
  const { key, value } = req.body ?? {};
  if (!isText(key, 200) || typeof value !== 'string') return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
  run(`INSERT INTO app_state (key, value, updated_at) VALUES (?, ?, ?)
    ON CONFLICT (key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`, key, value, now());
  res.json({ ok: true });
});

api.get('/documents', (req, res) => {
  if (!isText(req.query.collection, 500)) return res.status(400).json({ error: 'Thiếu collection' });
  const rows = all('SELECT id, data FROM documents WHERE collection = ? ORDER BY id', req.query.collection);
  res.json(rows.map(r => ({ id: r.id, data: JSON.parse(r.data) })));
});

api.put('/documents', (req, res) => {
  const { collection, id, data } = req.body ?? {};
  if (!isText(collection, 500) || !isText(id, 200) || !data || typeof data !== 'object' || Array.isArray(data))
    return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
  run(`INSERT INTO documents (collection, id, data, updated_at) VALUES (?, ?, ?, ?)
    ON CONFLICT (collection, id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`, collection, id, JSON.stringify(data), now());
  res.json({ ok: true });
});

api.delete('/documents', (req, res) => {
  if (!isText(req.query.collection, 500) || !isText(req.query.id, 200)) return res.status(400).json({ error: 'Thiếu mã' });
  run('DELETE FROM documents WHERE collection = ? AND id = ?', req.query.collection, req.query.id);
  res.json({ ok: true });
});

// Cho trang /db: chỉ đọc, và chỉ hai bảng này.
const TABLE_COLUMNS = { documents: 'collection, id, updated_at, data', app_state: 'key, updated_at, value' };
api.get('/tables/:name', (req, res) => {
  const { name } = req.params;
  if (!Object.hasOwn(TABLE_COLUMNS, name)) return res.status(404).json({ error: 'Không có bảng này' });
  res.json(all(`SELECT ${TABLE_COLUMNS[name]} FROM ${name} ORDER BY updated_at DESC LIMIT 1000`));
});

app.use('/api', api);

/* ---------- trang web: chỉ mở đúng các thư mục này ---------- */
for (const d of ['css', 'js', 'data']) app.use('/' + d, express.static(join(ROOT, d)));
app.get('/', (req, res) => res.sendFile(join(ROOT, 'index.html')));

app.get('/db', (req, res) => res.sendFile(join(ROOT, 'server', 'xem-db.html')));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: 'Server gặp lỗi' });
});

const openBrowser = () => { if (process.env.OPEN_BROWSER && process.platform === 'win32') exec(`start "" "${url}"`); };
const server = app.listen(PORT, '127.0.0.1');
server.on('listening', () => {
  console.log(`\nApp đang chạy: ${url}`);
  console.log(`Dữ liệu: ${DB_FILE}`);
  console.log('Giữ cửa sổ này mở khi học. Bấm Ctrl+C để tắt.\n');
  openBrowser();
});
server.on('error', e => {
  console.error(e.code === 'EADDRINUSE' ? `Cổng ${PORT} đang bận. Có thể app đã mở sẵn: ${url}` : e);
  process.exit(1);
});
