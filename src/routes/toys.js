const rt  = require('express').Router();
const Joi = require('joi');
const Toy = require('../models/Toy');
const auth = require('../mid/auth');
const own  = require('../mid/ownOrAdmin');

// סכמת בדיקה ליצירה/עדכון
const tVal = Joi.object({
  name: Joi.string().min(2).required(),
  info: Joi.string().allow(''),
  category: Joi.string().min(2).required(),
  img_url: Joi.string().uri().allow(''),
  price: Joi.number().min(0).required()
});

// GET /toys?skip=0
rt.get('/', async (req, res) => {
  const sk = Number(req.query.skip) || 0;
  const data = await Toy.find().sort({ _id: -1 }).skip(sk).limit(10);
  res.json(data);
});

// GET /toys/search?s=txt&skip=0
rt.get('/search', async (req, res) => {
  const sk = Number(req.query.skip) || 0;
  const s  = req.query.s || '';
  const q  = { $or: [ { name: { $regex:s,$options:'i'} }, { info: { $regex:s,$options:'i'} } ] };
  const data = await Toy.find(q).skip(sk).limit(10);
  res.json(data);
});

// GET /toys/category/:cat?skip=0
rt.get('/category/:cat', async (req, res) => {
  const sk = Number(req.query.skip) || 0;
  const cat = req.params.cat;
  const data = await Toy.find({ category:cat }).skip(sk).limit(10);
  res.json(data);
});

// POST /toys   (לא לשכוח שזה חייב טוקן)
rt.post('/', auth, async (req, res) => {
  const { error } = tVal.validate(req.body);
  if (error) return res.status(400).json({ err:error.message });
  const body = req.body;
  body.user_id = req.user._id;
  const toy = await Toy.create(body);
  res.status(201).json(toy);
});

// PUT /toys/:id   (לא לשכוח שזה חייב טוקן)
rt.put('/:id', auth, own, async (req, res) => {
  const { error } = tVal.validate(req.body);
  if (error) return res.status(400).json({ err:error.message });
  const toy = await Toy.findByIdAndUpdate(req.params.id, req.body, { new:true });
  res.json(toy);
});

// DELETE /toys/:id (לא לשכוח שזה חייב טוקן)
rt.delete('/:id', auth, own, async (req, res) => {
  await Toy.findByIdAndDelete(req.params.id);
  res.json({ msg:'del ok' });
});

// GET /toys/prices?min=0&max=100&skip=0
rt.get('/prices', async (req, res) => {
  const sk  = Number(req.query.skip) || 0;
  const min = Number(req.query.min) || 0;
  const max = req.query.max ? Number(req.query.max) : Number.MAX_SAFE_INTEGER;
  const data = await Toy.find({ price: { $gte:min, $lte:max } }).skip(sk).limit(10);
  res.json(data);
});

// GET /toys/single/:id
rt.get('/single/:id', async (req, res) => {
  const toy = await Toy.findById(req.params.id);
  if (!toy) return res.status(404).json({ err:'not found' });
  res.json(toy);
});

// GET /toys/count
rt.get('/count', async (req, res) => {
  const n = await Toy.countDocuments();
  res.json({ count:n });
});

module.exports = rt;
