// Middleware to check if user is authenticated
export const requireAuth = (req, res, next) => {
    if (!req.session.userId) {
        return res.status(401).json({ message: 'Authentication required' });
    }
    next();
};

// Middleware to check if user is admin
export const requireAdmin = (req, res, next) => {
    if (!req.session.userId) {
        return res.status(401).json({ message: 'Authentication required' });
    }

    if (req.session.userRole !== 'admin') {
        return res.status(403).json({ message: 'Admin access required' });
    }

    next();
};
