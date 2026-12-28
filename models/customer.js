const mongoose = require('mongoose')

const customerSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    email: {
        type: String
    },
    phoneNumber: {
        type: String,
        required: true
    },
    customerReference: {
        type: String,
        required: true
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {timestamps: true})

const Customer = mongoose.model('Customer', customerSchema)

module.exports = Customer