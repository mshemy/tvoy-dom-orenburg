import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'tvoydom-dev-secret-change-in-production';
const JWT_EXPIRES = '7d';

export const signToken = (user) =>
  jwt.sign({ id: user.id, role: user.role, email: user.email }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES
  });

const readToken = (req) => {
  const header = req.headers.authorization || '';
  return header.startsWith('Bearer ') ? header.slice(7) : null;
};

// Необязательная авторизация: гость проходит, токен (если есть) расшифровывается
export const optionalAuth = (req, res, next) => {
  const token = readToken(req);
  if (token) {
    try {
      req.auth = jwt.verify(token, JWT_SECRET);
    } catch {
      /* невалидный токен трактуем как гостя */
    }
  }
  next();
};

export const authRequired = (req, res, next) => {
  const token = readToken(req);
  if (!token) {
    return res.status(401).json({ error: 'Требуется авторизация' });
  }
  try {
    req.auth = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Сессия истекла или токен недействителен' });
  }
};

export const requireRealtor = (req, res, next) => {
  if (!req.auth || req.auth.role !== 'realtor') {
    return res
      .status(403)
      .json({ error: 'Доступ запрещён: действие доступно только риелторам' });
  }
  next();
};

export const publicUser = (user) => {
  if (!user) return null;
  const { password, ...safe } = user;
  return { ...safe };
};
