const mongoose = require('mongoose')

const loanSchema = new mongoose.Schema({
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer',
        required: true,
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    principal: {
        type: Number,
        required: true
    },
    duration: {
        type: Number,
        required: true
    },
    firstDueDate: {
        type: Date,
        required: true
    },
    repaymentDates: [{
        type: Date
    }],
    status: {
        type: String,
        required: true,
        default: 'Draft'
    }
}, {timestamps: true})

const Loan = mongoose.model('Loan', loanSchema)

module.exports = Loan