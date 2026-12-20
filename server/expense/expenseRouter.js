const express = require("express");
const router = express.Router();
const expenseService = require("./expenseService");
const { authenticateToken } = require('../user/auth');

router.post('/expense', authenticateToken, async (req, res) => {
    try {
        // כאן נשתמש במזהה המשתמש מה-auth middleware (req.user.userId)
        const expense = await expenseService.createExpense(req.body, req.user.userId);
        console.log("Created expense:", expense);
        res.status(201).json(expense);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/totalexpense', authenticateToken, async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        const total = await expenseService.getExpenses(startDate, endDate, req.user.userId);
        res.status(200).json({ total });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.get('/expenses', authenticateToken, async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        const expenses = await expenseService.getAllExpenses(startDate, endDate, req.user.userId);
        res.status(200).json(expenses);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

router.put('/expenses/:id', authenticateToken, async (req, res) => {
    try {
        const deletedExpense = await expenseService.deleteExpense(req.params.id, req.user.userId);
        if (!deletedExpense) {
            return res.status(404).json({ error: "Expense not found" });
        }
        res.status(200).json({ message: "Expense deleted successfully", expense: deletedExpense });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

module.exports = router;
