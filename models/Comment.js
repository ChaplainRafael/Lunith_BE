const mongoose = require('mongoose');


const commentSchema = new mongoose.Schema({
    user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
    project:{type:mongoose.Schema.Types.ObjectId,ref:'Project'},
    text:{type:String,required:true}
},{timestamps:true})

module.exports = mongoose.model('Comment',commentSchema);