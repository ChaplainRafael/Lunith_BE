const mongoose = require('mongoose');

const expenditureSchema = new mongoose.Schema({
    owner: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    category: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"ExpenseCategory"
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    amount: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    status: {
        type: Boolean,
        default: false
    },
    paidAt: {
        type: Date,
        default: null
    }
});

module.exports = mongoose.model('Expenditure', expenditureSchema);