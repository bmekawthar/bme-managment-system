const jwt = require('jsonwebtoken');
const User = require('../Models/user');

const authMiddleware = async (req, res, next) => {
    const token = req.cookies && req.cookies.token;

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized. Please sign in.'
        });
    }

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            success: false,
            message: 'Authentication configuration error.'
        });
    }

    let decoded;

    // Verify JWT
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Your session is invalid or has expired. Please sign in again.'
        });
    }

    // Confirm that the account still exists and is active
    try {
        const user = await User.findById(decoded.id).select('-password');

        if (!user || user.status !== 'active') {
            res.clearCookie('token', {
                httpOnly: true,
                sameSite: 'Strict',
                secure: false
            });

            return res.status(401).json({
                success: false,
                message: 'This account is unavailable. Please sign in again.'
            });
        }

        // Always use the current database role, not the role stored in the JWT
        req.user = {
            id: user._id.toString(),
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            status: user.status
        };

        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Unable to verify the user account.'
        });
    }
};

module.exports = authMiddleware;