const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const app = express();

mongoose.connect('mongodb://127.0.0.1:27017/budgetDB')
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log("❌ DB Error:", err));

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(session({ 
    secret: 'superSecretKey', 
    resave: false, 
    saveUninitialized: true 
}));

const authRoutes = require('./routes/auth');
const dataRoutes = require('./routes/data');

app.use('/', authRoutes);
app.use('/', dataRoutes);

app.listen(3000, 'localhost', () => console.log("🚀 Server running on http://localhost:3000"));
