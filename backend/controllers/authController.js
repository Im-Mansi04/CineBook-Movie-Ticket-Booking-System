const bcrypt = require('bcryptjs');
const User = require('../models/User');
const signToken = require('../utils/token');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'Name, email and password are required.' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must be at least 8 characters.' });
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ message: 'An account with this email already exists.' });
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password: await bcrypt.hash(password, 12) });
    res.status(201).json({ token: signToken(user._id), user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin } });
  } catch (error) { res.status(500).json({ message: 'Unable to create account.' }); }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email || '').trim().toLowerCase() }).select('+password');
    if (!user || !(await bcrypt.compare(password || '', user.password))) return res.status(401).json({ message: 'Incorrect email or password.' });
    res.json({ token: signToken(user._id), user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin } });
  } catch (error) { res.status(500).json({ message: 'Unable to sign in.' }); }
};

exports.me = (req, res) => res.json({ id: req.user._id, name: req.user.name, email: req.user.email, isAdmin: req.user.isAdmin });
