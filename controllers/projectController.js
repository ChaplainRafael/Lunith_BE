const express = require ('express');
const Project = require ('../models/Project');
const User = require('../models/User');


const createProject=async (req,res) => {
  try {
    const {title, description,client} = req.body;
    const existingTitle = await Project.findOne({title});
    if (existingTitle){
        console.log('Title already Exists!');
        return res.status(409).json({message:'title in use Try a different one!'});
    }
    const newProject = await Project.create({
        title:title,
        description:description,
        owner:req.user.id,
        client:client,
    });
    return res.status(201).json({ message: 'project created successfully!', project: newProject });
  } catch (error) {
    console.log('server error while creating project:',error);
    return res.status(500).json({message:'Creating new project Failed!'})
  }
};

const getProjects=async (req,res) => {
  try {
    const projects = await Project.find({owner:req.user.id})
    .populate('client', 'name email')              
    .lean();
    return res.json(projects)
  } catch (error) {
    console.log(error)
    return res.status(500).json({ message: error.message });
  }
};

const deleteProject = async (req,res) => {
    const {id} = req.params;
    const projectToDelete = await Project.findById(id);
    if (!projectToDelete){
        return res.status(404).json({message:'project not found!'});
    }
    if(req.user.id !== projectToDelete.owner.toString()){
        return res.status(403).json({message:'Unauthorized access!'});
    }
    await Step.deleteMany({ projectId: id });
    await projectToDelete.deleteOne();
    res.status(200).json({message:'project deleted successfully!'})
}

const getOneProject= async (req,res) => {
  try {
    const {id}= req.params;
    if(!id){
      return res.status(400).json({message:'project Id not valid!'});
    }
    const foundProject = await Project.findById(id).populate("steps");

    if(!foundProject){
      return res.status(404).json({message:'project with this Id does not exist'});
    }
    res.status(200).json(foundProject);
  } catch (error) {
    console.error('Error while fetching a single project:', error);
    res.status(500).json({ message: 'Failed to fetch the project.' }); 
  }
};

const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description,client,type,status } = req.body;

    // find and verify project
    if (!id) {
      return res.status(400).json({ message: 'project ID not valid!' });
    }
    const foundProject = await Project.findById(id);
    if (!foundProject) {
      return res.status(404).json({ message: 'project with this ID does not exist.' });
    }

    // only owner can modify
    if (req.user.id !== foundProject.owner.toString()) {
      return res.status(403).json({ message: 'Unauthorized access!' });
    }

    // only change given data
    if (title !== undefined) foundProject.title = title;
    if (description !== undefined) foundProject.description = description;
    if (client !== undefined) foundProject.client = client;
    if (type !== undefined) foundProject.type = type;
    if (status !== undefined) foundProject.status = status;

    // update and return to FE
    const updatedProject = await foundProject.save();

    return res.status(200).json({
      message: 'project updated successfully!',
      project: updatedProject
    });

  } catch (error) {
    console.error('Error during Update operations:', error);
    res.status(500).json({ message: 'Update operation failed!' });
  }
};


module.exports = {
  createProject,
  getProjects,
  deleteProject,
  getOneProject,
  updateProject,
};
