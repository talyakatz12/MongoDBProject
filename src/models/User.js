// יבוא שנדע את המבנה שדות סוגים וכו
const { Schema, model } = require('mongoose');

// סכמת משתמש
const uSch = new Schema({
  name:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, unique: true, trim: true, lowercase: true },
  password: { type: String, required: true },              // ישמר אחרי hash
  role:     { type: String, enum: ['USER','ADMIN'], default: 'USER' }
}, { timestamps: true });                                   // יוסיף createdAt/updatedAt אוטומטית

// מודל
module.exports = model('User', uSch);
