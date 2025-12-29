const express = require('express');
const router = express.Router(); // We use Router() instead of app
const bcrypt = require('bcryptjs');
const User = require('../models/User'); // Go up one folder (..)

// 1. Login Page (Root)
router.get('/', (req, res) => res.render('login'));

// 2. Register Page
router.get('/register', (req, res) => res.render('register'));

// 3. Handle Registration
router.post('/register', async (req, res) => {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    await User.create({ username: req.body.username, password: hashedPassword });
    res.redirect('/');
});

// 4. Handle Login
router.post('/login', async (req, res) => {
    const user = await User.findOne({ username: req.body.username });
    if (user && await bcrypt.compare(req.body.password, user.password)) {
        req.session.userId = user._id;
        req.session.username = user.username;
        res.redirect('/dashboard');
    } else {
        res.send("Wrong credentials. <a href='/'>Try again</a>");
    }
});

// 5. Logout
router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

module.exports = router; // Export this so app.js can use it