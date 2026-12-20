const Expense = require('./expenseModel');

async function addExpense(newExpense, userId) {
    if (!newExpense.amount || !newExpense.date || !newExpense.customer) {
        throw new Error("שדות חובה חסרים: amount, date, customer");
    }
    newExpense.user = userId;
    return await Expense.create(newExpense);
}

const getEx = async function (startDate, endDate, userId) {
    const start = new Date(startDate);
    start.setUTCHours(0, 0, 0, 0);

    const end = new Date(endDate);
    end.setUTCHours(23, 59, 59, 999);

    const expenses = await Expense.find({ 
        date: { $gte: start, $lte: end },
        isDeleted: false,
        user: userId
    });
    return expenses;
};

const getOne = async function (expenseID, userId) {
    const expense = await Expense.findOne({ _id: expenseID, user: userId });
    return expense;
};

const deleteEx = async (expenseID, userId) => {
    const expense = await Expense.findOne({ _id: expenseID, user: userId });
    if (!expense || expense.isDeleted) {
        return null;
    }
    expense.isDeleted = true;
    await expense.save();
    return expense;
};


module.exports = {
    addExpense,getEx,getOne,deleteEx
};
