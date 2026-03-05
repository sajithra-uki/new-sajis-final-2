const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - verify token from x-auth-token header
const protect = async (req, res, next) => {
    let token;

    // Check for token in x-auth-token header (matches your frontend)
    if (req.headers['x-auth-token']) {
        try {
            // Get token from header
            token = req.headers['x-auth-token'];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Get user from token
            req.user = await User.findById(decoded.id).select('-password');

            if (!req.user) {
                return res.status(401).json({ 
                    success: false,
                    message: 'User not found' 
                });
            }

            // Check if user is active
            if (!req.user.isActive) {
                return res.status(401).json({ 
                    success: false,
                    message: 'Account is deactivated' 
                });
            }

            next();

        } catch (error) {
            console.error('Auth middleware error:', error);
            return res.status(401).json({ 
                success: false,
                message: 'Not authorized, token failed' 
            });
        }
    } else {
        return res.status(401).json({ 
            success: false,
            message: 'Not authorized, no token' 
        });
    }
};

// Admin middleware
const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(403).json({ 
            success: false,
            message: 'Not authorized as admin' 
        });
    }
};

module.exports = { protect, admin };