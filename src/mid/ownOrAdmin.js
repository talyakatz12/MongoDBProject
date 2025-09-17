// טוען את מודל הצעצועים
const Toy = require('../models/Toy');

module.exports = async (req, res, next) => {
  try {
    if (req.user?.role === 'ADMIN') return next();
    const toy = await Toy.findById(req.params.id);// מביא את הצעצוע לפי :id
    if (!toy) return res.status(404).json({ err: 'not found' }); // לא קיים
    if (String(toy.user_id) !== String(req.user._id))//לא הבעלים
      return res.status(403).json({ err: 'not owner' });//אסור
    next();
  } catch {
    res.status(500).json({ err: 'check fail' });//שגיאת השרת
  }
};
