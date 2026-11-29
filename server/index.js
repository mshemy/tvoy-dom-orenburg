import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db, initDatabase, mapRowToProperty } from './db.js';
import {
  signToken,
  optionalAuth,
  authRequired,
  requireRealtor,
  publicUser
} from './auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use('/uploads', express.static(uploadsDir));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    const safeName = `photo-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;
    cb(null, safeName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Разрешена загрузка только изображений'));
    }
  }
});

initDatabase();

const PROPERTY_STATUSES = ['active', 'sold', 'rented'];
const REQUEST_STATUSES = ['new', 'confirmed', 'completed', 'cancelled'];
const ROLES = ['user', 'realtor'];

const getPropertyById = (id) => db.prepare('SELECT * FROM properties WHERE id = ?').get(id);

const validateProperty = (p) => {
  if (!p || typeof p !== 'object') return 'Пустое тело запроса';
  if (!p.title || !String(p.title).trim()) return 'Укажите название объекта';
  if (!p.type || !p.dealType) return 'Укажите тип объекта и тип сделки';
  if (!(Number(p.price) > 0)) return 'Стоимость должна быть больше нуля';
  if (!(Number(p.area) > 0)) return 'Площадь должна быть больше нуля';
  if (!p.district || !p.address || !String(p.address).trim()) return 'Укажите район и адрес';
  if (p.status && !PROPERTY_STATUSES.includes(p.status)) return 'Недопустимый статус объекта';
  return null;
};

const propertyParams = (p) => [
  String(p.title).trim(),
  p.type,
  p.typeLabel || 'Квартира',
  p.dealType,
  Number(p.price),
  Number(p.area),
  p.livingArea ? Number(p.livingArea) : null,
  p.kitchenArea ? Number(p.kitchenArea) : null,
  p.plotArea || null,
  Number(p.rooms) || 1,
  Number(p.floor) || 1,
  Number(p.totalFloors) || 1,
  p.district,
  String(p.address).trim(),
  p.residentialComplex || '',
  JSON.stringify(p.coordinates || [51.7682, 55.097]),
  p.status || 'active',
  Number(p.yearBuilt) || 2024,
  p.ceilingHeight || '2.85 м',
  p.bathroom || 'Совмещенный',
  JSON.stringify(p.features || []),
  p.description || '',
  JSON.stringify(p.images || [])
];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Твой дом — Оренбург REST API (SQLite)' });
});


app.post('/api/auth/login', (req, res) => {
  const { email, password, role } = req.body || {};
  if (!email || !password || !ROLES.includes(role)) {
    return res.status(400).json({ success: false, message: 'Укажите email, пароль и роль.' });
  }
  const user = db
    .prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?) AND role = ?')
    .get(email, role);

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({
      success: false,
      message: 'Неверный Email, пароль или выбранная роль.'
    });
  }
  res.json({ success: true, user: publicUser(user), token: signToken(user) });
});

app.post('/api/auth/register', (req, res) => {
  const u = req.body || {};
  if (!u.name?.trim() || !u.email?.trim() || !u.phone?.trim()) {
    return res.status(400).json({ success: false, message: 'Заполните ФИО, Email и телефон.' });
  }
  if (!/^\S+@\S+\.\S+$/.test(u.email)) {
    return res.status(400).json({ success: false, message: 'Некорректный Email.' });
  }
  if (!u.password || u.password.length < 6) {
    return res.status(400).json({ success: false, message: 'Пароль должен быть не короче 6 символов.' });
  }
  if (!ROLES.includes(u.role)) {
    return res.status(400).json({ success: false, message: 'Недопустимая роль.' });
  }
  const existing = db.prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(?)').get(u.email);
  if (existing) {
    return res
      .status(400)
      .json({ success: false, message: 'Пользователь с таким Email уже зарегистрирован.' });
  }

  const id = `${u.role}-${Date.now()}`;
  const avatar =
    u.role === 'realtor'
      ? '/uploads/realtor-1.jpg'
      : '/uploads/client-1.jpg';

  db.prepare(
    `INSERT INTO users (id, name, email, password, phone, role, position, experience, avatar, agencyBranch, preferredDistrict)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    u.name.trim(),
    u.email.trim(),
    bcrypt.hashSync(u.password, 10),
    u.phone.trim(),
    u.role,
    u.position || 'Специалист по недвижимости',
    u.experience || '3 года опыта',
    avatar,
    u.agencyBranch || 'Центральный офис — ул. Советская, 48',
    u.preferredDistrict || 'Ленинский'
  );

  const created = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
  res.status(201).json({ success: true, user: publicUser(created), token: signToken(created) });
});

app.get('/api/auth/me', authRequired, (req, res) => {
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.auth.id);
  if (!user) return res.status(401).json({ error: 'Пользователь не найден' });
  res.json({ user: publicUser(user) });
});

app.put('/api/users/:id', authRequired, (req, res) => {
  if (req.auth.id !== req.params.id) {
    return res.status(403).json({ error: 'Можно редактировать только свой профиль' });
  }
  const { name, phone, email, preferredDistrict } = req.body || {};
  if (!name?.trim() || !phone?.trim() || !email?.trim()) {
    return res.status(400).json({ error: 'Заполните ФИО, телефон и email' });
  }
  const taken = db
    .prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(?) AND id != ?')
    .get(email, req.params.id);
  if (taken) return res.status(400).json({ error: 'Этот Email уже занят' });

  db.prepare(
    'UPDATE users SET name = ?, phone = ?, email = ?, preferredDistrict = ? WHERE id = ?'
  ).run(name.trim(), phone.trim(), email.trim(), preferredDistrict || 'Ленинский', req.params.id);

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id);
  res.json({ success: true, user: publicUser(user) });
});

// ---------- PROPERTIES ----------
app.get('/api/properties', (req, res) => {
  const rows = db.prepare('SELECT * FROM properties ORDER BY createdAt DESC').all();
  res.json(rows.map(mapRowToProperty));
});

app.get('/api/properties/:id', (req, res) => {
  const row = getPropertyById(req.params.id);
  if (!row) return res.status(404).json({ error: 'Объект недвижимости не найден' });
  res.json(mapRowToProperty(row));
});

app.post('/api/properties', authRequired, requireRealtor, (req, res) => {
  const error = validateProperty(req.body);
  if (error) return res.status(400).json({ error });

  const realtor = db.prepare('SELECT * FROM users WHERE id = ?').get(req.auth.id);
  if (!realtor) return res.status(401).json({ error: 'Пользователь не найден' });

  const id = `prop-${Date.now()}`;
  const p = req.body;
  db.prepare(
    `INSERT INTO properties (
      title, type, typeLabel, dealType, price, area, livingArea, kitchenArea, plotArea,
      rooms, floor, totalFloors, district, address, residentialComplex, coordinates, status,
      yearBuilt, ceilingHeight, bathroom, features, description, images,
      id, isFeatured, createdAt, realtorId, realtorName, realtorPhone, realtorEmail, realtorAvatar
    ) VALUES (${new Array(31).fill('?').join(', ')})`
  ).run(
    ...propertyParams(p),
    id,
    1,
    new Date().toISOString().split('T')[0],
    realtor.id,
    realtor.name,
    realtor.phone,
    realtor.email,
    realtor.avatar
  );

  res.status(201).json(mapRowToProperty(getPropertyById(id)));
});

app.put('/api/properties/:id', authRequired, requireRealtor, (req, res) => {
  if (!getPropertyById(req.params.id)) {
    return res.status(404).json({ error: 'Объект недвижимости не найден' });
  }
  const error = validateProperty(req.body);
  if (error) return res.status(400).json({ error });

  db.prepare(
    `UPDATE properties SET
      title = ?, type = ?, typeLabel = ?, dealType = ?, price = ?, area = ?,
      livingArea = ?, kitchenArea = ?, plotArea = ?, rooms = ?, floor = ?, totalFloors = ?,
      district = ?, address = ?, residentialComplex = ?, coordinates = ?, status = ?,
      yearBuilt = ?, ceilingHeight = ?, bathroom = ?, features = ?, description = ?, images = ?
     WHERE id = ?`
  ).run(...propertyParams(req.body), req.params.id);

  res.json(mapRowToProperty(getPropertyById(req.params.id)));
});

app.patch('/api/properties/:id/status', authRequired, requireRealtor, (req, res) => {
  const { status } = req.body || {};
  if (!PROPERTY_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Недопустимый статус объекта' });
  }
  if (!getPropertyById(req.params.id)) {
    return res.status(404).json({ error: 'Объект недвижимости не найден' });
  }
  db.prepare('UPDATE properties SET status = ? WHERE id = ?').run(status, req.params.id);
  res.json(mapRowToProperty(getPropertyById(req.params.id)));
});

app.delete('/api/properties/:id', authRequired, requireRealtor, (req, res) => {
  if (!getPropertyById(req.params.id)) {
    return res.status(404).json({ error: 'Объект недвижимости не найден' });
  }
  db.prepare('DELETE FROM properties WHERE id = ?').run(req.params.id);
  res.json({ success: true, id: req.params.id });
});

// ---------- VIEWING REQUESTS ----------
app.get('/api/requests', authRequired, (req, res) => {
  if (req.auth.role === 'realtor') {
    return res.json(db.prepare('SELECT * FROM requests ORDER BY createdAt DESC').all());
  }
  const rows = db
    .prepare(
      'SELECT * FROM requests WHERE userId = ? OR LOWER(clientEmail) = LOWER(?) ORDER BY createdAt DESC'
    )
    .all(req.auth.id, req.auth.email);
  res.json(rows);
});

app.post('/api/requests', optionalAuth, (req, res) => {
  const r = req.body || {};
  if (!r.propertyId || !getPropertyById(r.propertyId)) {
    return res.status(400).json({ error: 'Объект недвижимости не найден' });
  }
  if (!r.clientName?.trim() || !r.clientPhone?.trim()) {
    return res.status(400).json({ error: 'Укажите имя и телефон' });
  }
  const property = mapRowToProperty(getPropertyById(r.propertyId));

  const id = `req-${Date.now()}`;
  const now = new Date();
  const createdAt = `${now.toISOString().split('T')[0]} ${now.toTimeString().slice(0, 5)}`;

  db.prepare(
    `INSERT INTO requests (
      id, propertyId, propertyTitle, propertyAddress, propertyPrice, propertyImage,
      userId, clientName, clientPhone, clientEmail, realtorId, realtorName,
      preferredDate, preferredTime, comment, status, createdAt
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    property.id,
    property.title,
    property.address,
    property.price,
    property.images[0] || '',
    req.auth?.id || 'guest',
    r.clientName.trim(),
    r.clientPhone.trim(),
    r.clientEmail || '',
    property.realtorId,
    property.realtorName,
    r.preferredDate || '',
    r.preferredTime || '',
    r.comment || '',
    'new',
    createdAt
  );

  res.status(201).json(db.prepare('SELECT * FROM requests WHERE id = ?').get(id));
});

app.patch('/api/requests/:id/status', authRequired, (req, res) => {
  const { status } = req.body || {};
  if (!REQUEST_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Недопустимый статус заявки' });
  }
  const request = db.prepare('SELECT * FROM requests WHERE id = ?').get(req.params.id);
  if (!request) return res.status(404).json({ error: 'Заявка не найдена' });

  if (req.auth.role !== 'realtor') {
    const isOwner =
      request.userId === req.auth.id ||
      request.clientEmail?.toLowerCase() === req.auth.email?.toLowerCase();
    if (!isOwner || status !== 'cancelled') {
      return res.status(403).json({ error: 'Клиент может только отменить собственную заявку' });
    }
  }
  db.prepare('UPDATE requests SET status = ? WHERE id = ?').run(status, req.params.id);
  res.json(db.prepare('SELECT * FROM requests WHERE id = ?').get(req.params.id));
});

// ---------- CALLBACKS ----------
app.post('/api/callbacks', (req, res) => {
  const c = req.body || {};
  if (!c.name?.trim() || !c.phone?.trim()) {
    return res.status(400).json({ error: 'Укажите имя и телефон' });
  }
  const id = `cb-${Date.now()}`;
  db.prepare(
    `INSERT INTO callbacks (id, name, phone, email, topic, office, message, createdAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    c.name.trim(),
    c.phone.trim(),
    c.email || '',
    c.topic || c.goal || 'Консультация',
    c.office || c.district || 'Центральный офис',
    c.message || '',
    new Date().toISOString()
  );
  res.status(201).json({ success: true, id });
});

// ---------- FILE UPLOADS ----------
app.post('/api/upload', (req, res) => {
  upload.array('photos', 20)(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Ошибка при загрузке файлов' });
    }
    const files = req.files || [];
    const urls = files.map((f) => `/uploads/${f.filename}`);
    res.json({ urls });
  });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Маршрут API не найден' }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => {
  console.log(`Server & SQLite DB running on http://localhost:${PORT}`);
});
