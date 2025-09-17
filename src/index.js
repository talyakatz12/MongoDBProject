// טוען משתני סביבה
require('dotenv').config();

// יבוא ספריות 
const ex = require('express');
const crs = require('cors');
const log = require('morgan');

// מחבר DB
const db = require('./cfg/db');

// מייבאים את ראוט המשתמשים
const usersRt = require('./routes/users');
// מייבאים את ראוט הצעוצעוים
const toysRt = require('./routes/toys');

// יצירת אפליקציה
const app = ex();

app.use(crs());            // נותן קריאות מהדפדפן
app.use(ex.json());        // פרסינג של JSON בבקשה
app.use(log('dev'));       // לוג קצר לקונסול

// כל הכתובות שמתחילות ב־/users יגיעו לקובץ שהוספנו.
app.use('/users', usersRt);
// כל הכתובות שמתחילות ב־/toys יגיעו לקובץ שהוספנו.
app.use('/toys', toysRt);


// ראוט בדיקה כדי שאדע שהשרת עובד
app.get('/', (req, res) => {
  res.json({ msg: 'API is work' });
});

// מנסה לקרוא את הport ואם אין אז יש ברירת מחדל
const port = process.env.PORT || 3001;
// דף שגיאות
app.use((req,res)=>res.status(404).json({err:'not found'}));


// DB  האזנה לפורט
db().then(() => {
  app.listen(port, () => console.log('srv: ' + port));
}).catch(err => {
  console.error('db err:', err.message);
});
