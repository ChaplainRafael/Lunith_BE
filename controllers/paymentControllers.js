const Payment = require('../models/Payment');

const getPayments = async (req,res) => {
    try {
        const payments = await Payment.find({owner:req.user.id});
        return res.status(200).json(payments);
    } catch (error) {
    console.error('error during getting payment list:', error);
    res.status(500).json({ message: 'Failed to fetch payments' });
    }
}

const createPayments = async (req,res) => {
    try {
        const {client,date,amount} = req.body;
        console.log(req.body);

        if (!amount) {
            return res.status(400).json({ message: 'Amount is required' });
        }
        const newPayment = await Payment.create({
            client:client,
            amount:amount,
            date:date,
            owner:req.user.id
        })
        return res.status(201).json(newPayment);
    } catch (error) {
    console.error('error during creating payment item:', error);
    res.status(500).json({ message: 'Failed to create payments' });
    }
}

const updatePayment = async (req,res) => {
    try {
        const updatedPayment= await Payment.findOneAndUpdate(
            {
                _id:req.params.id,
                owner:req.user.id,
            },
            {
                status:"PAID"
            },
            {
                new:true
            }
        );
        return res.status(200).json({payment: updatedPayment,message:"Payment updated"});
    } catch (error) {
    console.error('error during updating payment item:', error);
    res.status(500).json({ message: 'Failed to update payment' });  
    }
}
const removePayment = async (req,res) => {
    try {
        const deleted = await Payment.findOneAndDelete({ _id:req.params.id, owner:req.user.id });
        if (!deleted) return res.status(404).json({ message: "Payment not found or not authorized" });
        return res.status(200).json({ message: "Payment removed" });
    } catch (error) {
    console.error('error during removing payment item:', error);
    res.status(500).json({ message: 'Failed to remove payment' });  
    }
}

module.exports={
    getPayments,
    createPayments,
    removePayment,
    updatePayment
}