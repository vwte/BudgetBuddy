const express = require('express');
const router = express.Router();
const Expense = require('../models/Expense'); 
const Bill = require('../models/Bill');


const requireLogin = (req, res, next) => {
    if (!req.session.userId) return res.redirect('/');
    next();
};


router.get('/dashboard', requireLogin, async (req, res) => {
    const expenses = await Expense.find({ userID: req.session.userId });
    let total = 0;
    expenses.forEach(e => total += e.amount);
    res.render('dashboard', { user: req.session.username, total: total });
});

router.get('/expenses', requireLogin, async (req, res) => {
    const expenses = await Expense.find({ userID: req.session.userId });
    res.render('expenses', { expenses: expenses });
});

router.post('/add-expense', requireLogin, async (req, res) => {
    await Expense.create({ ...req.body, userID: req.session.userId });
    res.redirect('/expenses');
});

router.get('/delete-expense/:id', requireLogin, async (req, res) => {
    await Expense.findByIdAndDelete(req.params.id);
    res.redirect('/expenses');
});


router.get('/bills', requireLogin, async (req, res) => {
    const bills = await Bill.find({ userId: req.session.userId });
    res.render('bills', { bills: bills });
});

router.post('/add-bill', requireLogin, async (req, res) => {
    const split = req.body.totalAmount / req.body.peopleCount;
    await Bill.create({ ...req.body, splitAmount: split, userId: req.session.userId });
    res.redirect('/bills');
});

module.exports = router;