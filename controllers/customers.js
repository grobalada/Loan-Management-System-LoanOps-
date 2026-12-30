const Customer = require('../models/customer')

const index = async (req,res) => {
    const customers = await Customer.find({
        owner: req.session.user._id
    })
    res.render('customers/index.ejs', {
        customers
    })
}

const newCustomer = (req,res) => {
    res.render('customers/new.ejs')
}

const create = async (req,res) => {

    req.body.owner = req.session.user._id
    await Customer.create(req.body)
    res.redirect('/customers')
}

module.exports = {
    index,
    newCustomer,
    create
}