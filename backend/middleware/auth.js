import jwt from 'jsonwebtoken';
import User from '../models/User.js';

/**
 * Protect routes that require a logged-in user.
 * Expects an "Authorization: Bearer <token>" header, verifies the JWT and
 * attaches the matching user document to req.user.
 */
export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not authorised, no token provided' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'Not authorised, user no longer exists' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Not authorised, token failed' });
  }
};

/**
 * Restrict a route to one or more roles. Use after `protect`.
 * Example: router.post('/', protect, authorize('host', 'admin'), handler)
 */
export const authorize = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res
      .status(403)
      .json({ message: 'You do not have permission to perform this action' });
  }
  next();
};
