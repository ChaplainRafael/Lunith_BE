const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema(
    {
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }
    ,
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Client',
    },
    title:{
        type:String,
        required:[true,'Title is Required!'],
        maxLength:64,
        trim:true
    },
    description:{
        type:String,
    },
    type:{
        type:String,
        enum:['work','personal'],
        default:'work'
    },
    status:{
        type:String,
        enum:['planning','in-progress','done'],
        default:'in-progress'
    },
    position: {
        type: Number,
    },    
    deadline:Date
    
},
{
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
}
,{timestamps:true})
ProjectSchema.virtual("steps", {
    ref: "Step",
    localField: "_id",
    foreignField: "project",
});
module.exports= mongoose.model('Project',ProjectSchema);