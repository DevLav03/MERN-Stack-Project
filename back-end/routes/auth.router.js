// routes/auth.js
const express = require('express');
const router = express.Router();

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const User = require('../models/user.model.js');
const verifyToken = require('../middleware/auth.middleware.js');

const { signAccessToken, signRefreshToken } = require('../middleware/token.middleware.js');

// GET PROFILE
router.get('/profile', verifyToken, async (req, res) => {

  // console.log(verifyToken, req);
  try {
    const user = await User.findById(req.userId).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ status: 'success', user });

  } catch (err) {
    //console.log(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// REFRESH TOKEN
router.post('/refresh', async (req, res) => {
  const token = req.cookies.refreshToken;

  if (!token) return res.sendStatus(401);

  try {
    const payload = jwt.verify(token, process.env.REFRESH_SECRET);

    const user = await User.findById(payload._id);
    console.log('REFRESH TOKEN PAYLOAD:', payload);
    if (!user || user.tokenVersion !== payload.tokenVersion) {
      return res.sendStatus(401);
    }

    const newAccessToken = signAccessToken(user);
    const newRefreshToken = signRefreshToken(user);

    res.cookie('refreshToken', newRefreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax'
    });

    res.json({ accessToken: newAccessToken });

  } catch {
    res.sendStatus(401);
  }
});


router.post('/login', async (req, res) => {

  // 1. Check email exists
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.json({ staus: 'failed', message: 'Invalid email or password' });
  }

  // 2. Compare password
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.json({ staus: 'failed', message: 'Invalid email or password' });
  }

  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: false,   // localhost
    sameSite: 'lax',
    //path: '/auth/refresh'
  });

  res.json({
    status: 'success',
    message: 'Login successful',
    accessToken
  });
});

//User Registration
router.post('/register', async (req, res) => {

  try {

    console.log('REQ BODY:', req.body);
    const { name, email, password } = req.body;

    // 1. Check user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.json({ staus: 'failed', message: 'Email already registered' });
    }

    // 2. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Save user
    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    res.json({
      status: 'success',
      message: 'Login successful'
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Data not saved' });
  }
});

// LOGOUT
router.get('/logout', verifyToken, async (req, res) => {
  const token = req.cookies.refreshToken;

  if (token) {
    const payload = jwt.decode(token);
    if (payload?._id) {
      await User.findByIdAndUpdate(payload._id, {
        $inc: { tokenVersion: 1 }
      });
    }
    res.clearCookie('refreshToken', {
      httpOnly: true,
      secure: false,
      sameSite: 'lax'
    });
    res.json({
      status: 'success',
      message: 'Logout successful',
    });
    return;
  }

  return res.json({
    status: 'failed',
    message: 'No refresh token provided',
  });

});


module.exports = router;
