import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

// Minimal in-memory users (replace with DB in production)
const users = [
  { id: 1, username: 'admin', passwordHash: bcrypt.hashSync('adminpass', 8), role: 'admin' },
  { id: 2, username: 'user', passwordHash: bcrypt.hashSync('userpass', 8), role: 'user' }
];

export const login = (req: Request, res: Response) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Username and password required' });

  const user = users.find(u => u.username === username);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const valid = bcrypt.compareSync(password, user.passwordHash);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
};

export const me = (req: Request, res: Response) => {
  const auth = req.headers.authorization as string | undefined;
  if (!auth) return res.status(401).json({ message: 'No token provided' });
  const token = auth.split(' ')[1];
  try {
    const data = jwt.verify(token, JWT_SECRET) as any;
    res.json({ user: data });
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};
