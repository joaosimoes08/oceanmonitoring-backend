const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: 'Authorization header missing' });
    }

    const token = authHeader.split(' ')[1];

    if (!token || token !== process.env.API_KEY) {
        return res.status(401).json({ message: 'Invalid or missing API key' });
    }

    next();
};

module.exports = authenticate;
