const passport = require('passport');
const User = require('../models/user');

// POST /api/register
const register = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({ message: 'All fields required' });
    }

    try {
        const user = new User({ name, email });
        user.setPassword(password);
        await user.save();
        return res.status(200).json({ token: user.generateJWT() });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({ message: 'An account with that email already exists' });
        }
        console.error(err);
        return res.status(500).json({ message: 'Registration failed' });
    }
};

// POST /api/login
const login = (req, res) => {
    if (!req.body.email || !req.body.password) {
        return res.status(400).json({ message: 'All fields required' });
    }

    passport.authenticate('local', { session: false }, (err, user, info) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ message: 'Login failed' });
        }
        if (!user) {
            return res.status(401).json(info);
        }
        return res.status(200).json({ token: user.generateJWT() });
    })(req, res);
};

module.exports = {
    register,
    login
};
