//יצרתי את זה כדי לבדוק שלבקשות יש טוקן לפני שממשיכים לראוטרים אחרים

// ספריית JWT
const jt = require('jsonwebtoken');

// בודק אם יש טוקן ומפרש אותו
module.exports = (req, res, next) => {
  const tok = req.header('x-api-key');       // שמים טוקן בהדר
  if (!tok) return res.status(401).json({ err: 'no token' });
  try {
    req.user = jt.verify(tok, process.env.JWT_SECRET); // מוסיף req.user
    next();
  } catch {
    res.status(401).json({ err: 'not good token' });
  }
};


