const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = function (req, res, next) {

  const authHeader = req.headers.authorization;;

  if (!authHeader) {
    return res.status(401).json({ message: 'Token missing' });
  }
  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_SECRET);
    req.userId = decoded._id;
    //console.log('User ID set in request:', req.userId);
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token', error: err });
  }

};