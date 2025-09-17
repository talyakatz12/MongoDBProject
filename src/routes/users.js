const rt  = require('express').Router();   // ראוטר 
const bc  = require('bcryptjs');           // bcrypt לקידוד סיסמה
const jt  = require('jsonwebtoken');       // JWT לטוקן
const Joi = require('joi');                // ולידציה
const U   = require('../models/User');     // מודל משתמש

// סכמות בדיקה
const regSch = Joi.object({
  name: Joi.string().min(2).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('USER','ADMIN').optional()
});

const logSch = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

// POST /users  – רישום
rt.post('/', async (req, res) => {
  try {
    //  בדיקת קלט
    const { error } = regSch.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });

    const { name, email, password, role } = req.body;

    //  אין כפילות אימייל
    const exist = await U.findOne({ email });
    if (exist) return res.status(400).json({ error: 'Email exists' });

    //  האש לסיסמה
    const hash = await bc.hash(password, 10);

    //  יצירה ושמירה
    const u = await U.create({ name, email, password: hash, role: role || 'USER' });

    //  החזרה ללא הסיסמה
    res.status(201).json({ _id: u._id, name: u.name, email: u.email, role: u.role, createdAt: u.createdAt });
  } catch (e) {
    res.status(500).json({ error: 'register failed' });
  }
});

// POST /users/login – כניסה
rt.post('/login', async (req, res) => {
  try {
    //  ולידציה
    const { error } = logSch.validate(req.body);
    if (error) return res.status(400).json({ error: error.message });

    const { email, password } = req.body;

    //  מציאת משתמש
    const u = await U.findOne({ email });
    if (!u) return res.status(401).json({ error: 'bad creds' });

    //  בדיקת סיסמה
    const ok = await bc.compare(password, u.password);
    if (!ok) return res.status(401).json({ error: 'bad creds' });

    //  יצירת טוקן
    const tok = jt.sign({ _id: u._id, role: u.role, name: u.name, email: u.email }, process.env.JWT_SECRET, { expiresIn: '7d' });

    //  מחזירים טוקן
    res.json({ token: tok });
  } catch (e) {
    res.status(500).json({ error: 'login failed' });
  }
});

const auth = require('../mid/auth');

// rt.get('/me', auth, (req, res) => {
  // מחזיר מי המשתמש לפי הטוקן
//   const { _id, name, email, role } = req.user;
//   res.json({ _id, name, email, role });
// });


module.exports = rt;
