const { get } = require("mongoose");
const ExpenseCategory = require("../models/ExpenseCategory");


const createCategory = async (req,res) => {
    try {
        const {name,amount} = req.params;
        if(!name||!amount){
            return res.status(400).json({message:"name or amount missing!"});
        }
        const newCategory = await ExpenseCategory.create({
            name:name,
            amount:amount,
            owner:req.user.id
        });
        return res.status(201).json({newCategory,message:"category created"})
    } catch (error) {
        console.log("error while x category:",error);
        return res.status(x).json({message:"server error during x category"});
    } 
}
const getCategories = async (req,res) => {
    try {
        const categories = await ExpenseCategory.find({owner:req.user.id});
        return res.json(categories);
    } catch (error) {
        console.log("error while x category:",error);
        return res.status(x).json({message:"server error during x category"});
    } 
}
const removeCategory = async (req,res) => {
    try {
        
    } catch (error) {
        console.log("error while x category:",error);
        return res.status(x).json({message:"server error during x category"});
    } 
}
const updateCategory = async (req,res) => {
    try {
        
    } catch (error) {
        console.log("error while x category:",error);
        return res.status(x).json({message:"server error during x category"});
    } 
}

module.exports={
    createCategory,
    removeCategory,
    getCategories,
    updateCategory
}