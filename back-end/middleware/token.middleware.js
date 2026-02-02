const jwt = require('jsonwebtoken');
require('dotenv').config();

const ACCESS_SECRET = process.env.ACCESS_SECRET;
const REFRESH_SECRET = process.env.REFRESH_SECRET;

if (!ACCESS_SECRET || !REFRESH_SECRET) {
  throw new Error('JWT secrets are not defined');
}

exports.signAccessToken = (user) => {
  return jwt.sign(
    {
      _id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role
    },
    ACCESS_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY },
    //console.log( process.env.ACCESS_TOKEN_EXPIRY)
  );
};

exports.signRefreshToken = (user) => {
  return jwt.sign(
    {
      _id: user._id.toString(),
      tokenVersion: user.tokenVersion
    },
    REFRESH_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRY}
  );
};


