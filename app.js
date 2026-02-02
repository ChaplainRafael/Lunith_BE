const express = require('express');
const cors = require('cors');

// Routers
const projects = require('./routes/projects');
const auth = require('./routes/auth');
const step = require('./routes/step');
const comment = require('./routes/comment');
const clients = require('./routes/clients');
const payments = require('./routes/payments');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic test route
app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

// API routes
app.use('/api/projects', projects);
app.use('/api/auth', auth);
app.use('/api/step', step);
app.use('/api/comment', comment);
app.use('/api/clients', clients);
app.use('/api/payments', payments);

module.exports = app; // 👈 export the app, don't run it here
