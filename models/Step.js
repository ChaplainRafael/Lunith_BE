const mongoose = require('mongoose');

const StepSchema = new mongoose.Schema({
    title: {type:String, required: true,  trim: true},
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    title: { type: String, required: true,  trim: true },
    description: String ,
    status: { type: String, enum: ['pending','in-progress', 'done'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Step', StepSchema);
