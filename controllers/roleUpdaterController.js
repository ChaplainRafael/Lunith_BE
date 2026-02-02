const User = require('../models/User');

const updateUserRole = async (req,res) => {
    const {id} = req.params;
    const {role} = req.body;

    const validRoles= ["admin","editor","user"];
    if(!validRoles.includes(role)){
        return res.status(400).json({message:'invalid role'});
    };
    
    try {
        const user= await User.findById(id);
        if(!user){
            return res.status(400).json({message:'invalid user id'});
        };
        user.role = role;
        await user.save();

        res.status(200).json({message:'user role updated!',user});
    } catch (error) {
    console.error('Error updating user role:', error);
    res.status(500).json({ message: 'Server error during role update' });       
    }
};

module.exports = updateUserRole;