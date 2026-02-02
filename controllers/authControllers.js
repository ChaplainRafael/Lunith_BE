const User = require('../models/User');
const jwt = require('jsonwebtoken');

const createToken = (user)=>{
    return jwt.sign(
        { id: user._id, username: user.username, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
  );
}

const registerUser = async (req,res) => {
    try {
        const userInfo = req.body;
        console.log(userInfo);
        if(!userInfo.username||!userInfo.password||!userInfo.email){
            return res.status(400).json({message:'All fields are required'});
        }
        const pwMinLength = User.schema.paths.password.options.minLength;
        if(userInfo.password.length < pwMinLength){
            return res.status(400).json({message:`Password must be at least ${pwMinLength} characters`});
        };
        const existingUser= await User.findOne({username:userInfo.username});
        if (existingUser){
            return res.status(409).json({message:'username Taken , please try another one!'});
        }
        //create user
        const newUser = await User.create(userInfo);
        //token
        const token = createToken(newUser);
        //response
        res.status(200).json({
            message:'User created successfully.',
            user:{
                id:newUser._id,
                username:newUser.username,
                email:newUser.email,
                role:newUser.role
            },token
        });
    } catch (error) {
        console.error('register error:',error);
        res.status(500).json({message:'server error during registration!'});
    }
};
//login
const loginUser = async (req,res) => {
    try {
        const userInfo= req.body;
        //check input
        if(!userInfo.email||!userInfo.password){
            return res.status(400).json({message:'invalid credentials!'});
        }
        //find and verify 
        const user= await User.findOne({email:userInfo.email}).select('+password');
        if(!user){
            return res.status(401).json({message:'User with that email does not exist'});
        }
        const matchFound = await user.comparePassword(userInfo.password);
        if (!matchFound) {
            return res.status(401).json({ message: 'Invalid password.' });
        }
        const token=createToken(user);
        //respond  
        res.status(200).json({
            message:'Login successful.',
            user:{
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role                
            },token
        });
    } catch (error) {
        console.log('Login error:',error);
        res.status(500).json({message:'Server error during login.'})
    }
};



module.exports= {registerUser,loginUser};