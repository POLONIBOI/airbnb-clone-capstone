import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Build a signed JWT for a given user id.
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

/**
 * @desc   Register a new user
 * @route  POST /api/users/register
 * @access Public
 */
export const registerUser = async (req, res, next) => {
  try {
    const { username, password, role } = req.body;

    if (!username || !password) {
      res.status(400);
      throw new Error('Username and password are required');
    }

    const exists = await User.findOne({ username });
    if (exists) {
      res.status(409);
      throw new Error('That username is already in use');
    }

    const user = await User.create({ username, password, role });

    res.status(201).json({
      _id: user._id,
      username: user.username,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Authenticate a user and return a JWT
 * @route  POST /api/users/login
 * @access Public
 */
export const loginUser = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400);
      throw new Error('Username and password are required');
    }

    const user = await User.findOne({ username });
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error('Invalid username or password');
    }

    res.json({
      _id: user._id,
      username: user.username,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc   Get the profile of the logged-in user
 * @route  GET /api/users/me
 * @access Private
 */
export const getMe = async (req, res) => {
  res.json(req.user);
};
