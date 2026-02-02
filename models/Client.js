const mongoose = require('mongoose');

const ClientSchema = new mongoose.Schema({
    owner: {type:mongoose.Schema.Types.ObjectId, ref:'User', required: true },
    name: { type: String , required: true , trim: true },
    email: String,
    phone:String,
    company:String,
    note:String,
},{ timestamps: true }
);

module.exports = mongoose.model("Client",ClientSchema);