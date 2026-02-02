const express = require('express');
const Step = require('../models/Step');

const createStep = async (req,res) => {

    try {
        const {title,description,project} = req.body;
        const user = req.user.id;
        const existingStep = await Step.findOne({title,project});
        if(existingStep){
            return res.status(409).json({message:'Title already exists, try another.'});
        }
        if (!title ||!project){
            console.log(title,project)
            return res.status(403).json({message:'Title and Project are needed!'});
        }
        const newStep = await Step.create({
            owner:req.user.id,
            title:title,
            description:description,
            project:project,
        });
        res.status(201).json({message:'Step created successfully',step:newStep});
    } catch (error) {
        console.log('Error during Step creation Operation:',error);
        res.status(500).json({message:'Step creation failed!'});
    }
};

const getStepsByProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const steps = await Step.find({ project: projectId }).sort({ position: 1 });
    res.status(200).json(steps);
  } catch (error) {
    console.error('Error fetching Steps by Project:', error);
    res.status(500).json({ message: 'Failed to fetch Steps' });
  }
};

const getOneStep = async (req,res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(409).json({message:'Step id is not valid!'});
        }
        const foundStep = await Step.findById(id);
        if(!foundStep){
            return res.status(404).json({message:'Step not found!'});
        }
        res.status(200).json({message:'Step retrieved!',step:foundStep});
    } catch (error) {
        console.log('Error during Retrieving single Step:',error);
        res.status(500).json({message:'retrieval of Step failed!'});
    }
};

const updateStep = async (req,res) => {
    try {
        console.log(req.params)
        const { id } = req.params;
        const { title } = req.body;

        if (!id) return res.status(409).json({ message: 'Step ID is not valid!' });

        const toBeUpdatedStep = await Step.findById(id);
        if (!toBeUpdatedStep) return res.status(404).json({ message: 'Step not found!' });

        if (req.user.id !== toBeUpdatedStep.owner.toString()) {
            return res.status(403).json({ message: 'Unauthorized access!' });
        }

        toBeUpdatedStep.title = title;
        const updatedStep = await toBeUpdatedStep.save();

        res.status(200).json({ message: 'Step updated successfully!', step: updatedStep });
    } catch (error) {
        console.log('Error during updating Step:', error);
        res.status(500).json({ message: 'Updating step failed!' });
    }
};

const deleteStep = async (req,res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(409).json({message:'Step id is not valid!'});
        }
        const foundStep = await Step.findById(id);
        if (!foundStep) return res.status(404).json({ message: 'Step not found!' });

        if(req.user.id !== foundStep.owner.toString()){
            return res.status(403).json({message:'Unauthorized access!'});
        }
        await foundStep.deleteOne();
        res.status(200).json({message:'Step Deleted successfully!'});
    } catch (error) {
        console.log('Error during Delete operation:',error);
        res.status(500).json({message:'deleting Step failed!'});          
    }
};


module.exports = {
    createStep,
    getOneStep,
    updateStep,
    deleteStep,
    getStepsByProject
}