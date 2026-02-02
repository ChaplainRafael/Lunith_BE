const Client = require('../models/Client');
const Project = require('../models/Project');
// Get all clients
const getAllUserClients = async (req, res) => {
    try {
        const clients = await Client.find({owner:req.user.id});
        res.status(200).json(clients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get client by ID
const getClientById = async (req, res) => {
    try {
        const client = await Client.findOne({
            _id: req.params.id,
            owner: req.user.id
        });

        if (!client) {
            return res.status(404).json({ message: "Client not found or not authorized" });
        }
    res.status(200).json(client);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
//Client projects
const getClientProjects = async (req,res) => {
    try {
        console.log(req.params.id)
        if(!req.params.id) return res.status(400).json({message:"missing client id"});
        const projects = await Project.find({client : req.params.id});
        return res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
// Create new client
const createClient = async (req, res) => {
    try {
        const client = new Client({
        ...req.body,
        owner: req.user.id
        });

        const savedClient = await client.save();
        res.status(201).json(savedClient);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};


// Update client
const updateClient = async (req, res) => {
    try {
        const client = await Client.findOneAndUpdate({_id:req.params.id, owner:req.user.id}, req.body, { new: true });
        
        if (!client) {
            return res.status(404).json({ message: "Client not found or user not authorized" });
        }
        res.status(200).json(client);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete client
const deleteClient = async (req, res) => {
    try {
        const client = await Client.findOneAndDelete({_id:req.params.id, owner:req.user.id});
        if (!client) {
            return res.status(404).json({ message: "Client not found or user not authorized" });
        }
        res.status(200).json({ message: 'Client deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getAllUserClients,
    getClientById,
    getClientProjects,
    createClient,
    deleteClient,
    updateClient
}