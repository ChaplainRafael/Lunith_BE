const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema({
    owner: 
        { type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true },
    client: 
        { type: mongoose.Schema.Types.ObjectId,
            ref: 'Client',
            required: true },
    amount: 
        { type: Number,
            required: true },
    date: 
        {type:Date},
    status: 
        {type:String,
            enum:["PAID","PENDING"],
            efault:"PENDING"},
},{timestamps:true});

module.exports = mongoose.model("Payment",PaymentSchema);