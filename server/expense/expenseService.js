const expenseController = require('./expenseController');

// add a new expense
async function createExpense(expense, userId) {
    const newExpense = await expenseController.addExpense(expense, userId);
    return newExpense;
}

// get the total expenses for specific period
const getExpenses = async (startDate, endDate, userId) => {
    const expenses = await expenseController.getEx(startDate, endDate, userId);
    const totalExpenses = expenses.reduce((sum, expense) => {
        return sum + expense.amount;
    }, 0);
    return totalExpenses;
};

// get all expenses between start date and end date
const getAllExpenses = async (startDate, endDate, userId) => {
    const expenses = await expenseController.getEx(startDate, endDate, userId);
    return expenses;
};

const getOneExpense = async (expenseID, userId) => {
    const expense = await expenseController.getOne(expenseID, userId);
    return expense;
};

const deleteExpense = async (expenseID, userId) => {
    const expense = await expenseController.deleteEx(expenseID, userId);
    return expense;
};

module.exports = {
    createExpense,
    getExpenses,
    getAllExpenses,
    getOneExpense,
    deleteExpense
};
