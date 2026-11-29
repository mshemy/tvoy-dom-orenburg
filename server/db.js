import { DatabaseSync } from 'node:sqlite';
import bcrypt from 'bcryptjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  INITIAL_PROPERTIES,
  DEMO_USERS,
  INITIAL_REQUESTS
} from '../src/data/propertiesData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'tvoydom.sqlite');

export const db = new DatabaseSync(dbPath);

export const initDatabase = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      phone TEXT,
      role TEXT NOT NULL,
      position TEXT,
      experience TEXT,
      avatar TEXT,
      agencyBranch TEXT,
      preferredDistrict TEXT
    );

    CREATE TABLE IF NOT EXISTS properties (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      typeLabel TEXT,
      dealType TEXT NOT NULL,
      price INTEGER NOT NULL,
      area REAL NOT NULL,
      livingArea REAL,
      kitchenArea REAL,
      plotArea TEXT,
      rooms INTEGER,
      floor INTEGER,
      totalFloors INTEGER,
      district TEXT NOT NULL,
      address TEXT NOT NULL,
      residentialComplex TEXT,
      coordinates TEXT,
      status TEXT DEFAULT 'active',
      isFeatured INTEGER DEFAULT 0,
      createdAt TEXT,
      yearBuilt INTEGER,
      ceilingHeight TEXT,
      bathroom TEXT,
      features TEXT,
      description TEXT,
      images TEXT,
      realtorId TEXT,
      realtorName TEXT,
      realtorPhone TEXT,
      realtorEmail TEXT,
      realtorAvatar TEXT
    );

    CREATE TABLE IF NOT EXISTS requests (
      id TEXT PRIMARY KEY,
      propertyId TEXT NOT NULL,
      propertyTitle TEXT,
      propertyAddress TEXT,
      propertyPrice INTEGER,
      propertyImage TEXT,
      userId TEXT,
      clientName TEXT NOT NULL,
      clientPhone TEXT NOT NULL,
      clientEmail TEXT,
      realtorId TEXT,
      realtorName TEXT,
      preferredDate TEXT,
      preferredTime TEXT,
      comment TEXT,
      status TEXT DEFAULT 'new',
      createdAt TEXT
    );

    CREATE TABLE IF NOT EXISTS callbacks (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      topic TEXT,
      office TEXT,
      message TEXT,
      createdAt TEXT
    );
  `);

  // Seed users if empty
  const userCount = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
  if (userCount === 0) {
    const insertUser = db.prepare(`
      INSERT INTO users (id, name, email, password, phone, role, position, experience, avatar, agencyBranch, preferredDistrict)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const u of DEMO_USERS) {
      insertUser.run(
        u.id,
        u.name,
        u.email,
        bcrypt.hashSync(u.password, 10),
        u.phone || '',
        u.role,
        u.position || '',
        u.experience || '',
        u.avatar || '',
        u.agencyBranch || '',
        u.preferredDistrict || 'Ленинский'
      );
    }
  }

  // Seed properties if empty
  const propCount = db.prepare('SELECT COUNT(*) as count FROM properties').get().count;
  if (propCount === 0) {
    const insertProp = db.prepare(`
      INSERT INTO properties (
        id, title, type, typeLabel, dealType, price, area, livingArea, kitchenArea, plotArea,
        rooms, floor, totalFloors, district, address, residentialComplex, coordinates, status,
        isFeatured, createdAt, yearBuilt, ceilingHeight, bathroom, features, description, images,
        realtorId, realtorName, realtorPhone, realtorEmail, realtorAvatar
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const p of INITIAL_PROPERTIES) {
      insertProp.run(
        p.id,
        p.title,
        p.type,
        p.typeLabel,
        p.dealType,
        p.price,
        p.area,
        p.livingArea || null,
        p.kitchenArea || null,
        p.plotArea || null,
        p.rooms,
        p.floor,
        p.totalFloors,
        p.district,
        p.address,
        p.residentialComplex || '',
        JSON.stringify(p.coordinates || [51.7682, 55.097]),
        p.status || 'active',
        p.isFeatured ? 1 : 0,
        p.createdAt,
        p.yearBuilt || 2024,
        p.ceilingHeight || '2.85 м',
        p.bathroom || 'Совмещенный',
        JSON.stringify(p.features || []),
        p.description || '',
        JSON.stringify(p.images || []),
        p.realtorId || 'realtor-1',
        p.realtorName || 'Алексей Воронцов',
        p.realtorPhone || '+7 (3532) 44-88-10',
        p.realtorEmail || 'realtor@tvoydom56.ru',
        p.realtorAvatar || ''
      );
    }
  }

  // Seed initial requests if empty
  const reqCount = db.prepare('SELECT COUNT(*) as count FROM requests').get().count;
  if (reqCount === 0) {
    const insertReq = db.prepare(`
      INSERT INTO requests (
        id, propertyId, propertyTitle, propertyAddress, propertyPrice, propertyImage,
        userId, clientName, clientPhone, clientEmail, realtorId, realtorName,
        preferredDate, preferredTime, comment, status, createdAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const r of INITIAL_REQUESTS) {
      insertReq.run(
        r.id,
        r.propertyId,
        r.propertyTitle,
        r.propertyAddress,
        r.propertyPrice,
        r.propertyImage,
        r.userId,
        r.clientName,
        r.clientPhone,
        r.clientEmail,
        r.realtorId,
        r.realtorName,
        r.preferredDate,
        r.preferredTime,
        r.comment,
        r.status,
        r.createdAt
      );
    }
  }
};

export const mapRowToProperty = (row) => {
  if (!row) return null;
  return {
    ...row,
    isFeatured: Boolean(row.isFeatured),
    coordinates: row.coordinates ? JSON.parse(row.coordinates) : [51.7682, 55.097],
    features: row.features ? JSON.parse(row.features) : [],
    images: row.images ? JSON.parse(row.images) : []
  };
};
