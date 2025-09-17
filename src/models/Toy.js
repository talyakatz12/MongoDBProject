// יבוא שנדע את המבנה שדות סוגים וכו
const { Schema, model, Types } = require('mongoose');

// סכמת צעצוע
const tSch = new Schema({
  name:   { type: String, required: true, trim: true },
  info:   { type: String, default: '' },
  category: { type: String, required: true, trim: true },
  img_url:  { type: String, default: '' },
  price:  { type: Number, required: true, min: 0 },
  user_id: { type: Types.ObjectId, ref: 'User', required: true } // מי הוסיף
}, { timestamps: true });

module.exports = model('Toy', tSch);
