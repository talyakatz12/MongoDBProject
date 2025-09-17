// הקובץ שמחבר בין המסד לאפליקציה

const mg = require('mongoose');

// פונקציית חיבור ל-DB
async function db(){
  // לוקח את ה-URI מהסביבה
  const uri = process.env.MONGODB_URI;
  if(!uri) throw new Error('MONGODB_URI missing');

  // מתחבר בפועל
  await mg.connect(uri);

  // הדפסה כדי לדעת שחוברנו
  console.log('db: ok');
}

// מייצא את הפונקציה
module.exports = db;
