const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema(
    {
        username:{
            type:String,
            required:true,
            unique:true,
            trim:true,
            maxLength:24,
        },
        password:{
            type:String,
            required:true,
            minLength:8,
            select:false
        },
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true,
            match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
        },
        subscriptionPlan:{
            type:String,
            enum:['free','pro','ultimate'],
            default:'free'
        },
        createdAt:{
            type:Date,
        },
        
    },  { timestamps: true }
)
//encryption
UserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();

    try {
        const salt =await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password,salt);
        next();
    } catch (error) {
        console.error(error);
        next(error);
    };
})
//compare password 
UserSchema.methods.comparePassword= function (candidatePassword){
    return bcrypt.compare(candidatePassword,this.password)
};


module.exports=mongoose.model('User',UserSchema);