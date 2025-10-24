// server/routes/agentRoutes.js

const express = require('express');
const { protect, admin } = require('../middleware/auth');
const { createAgent, getAgents } = require('../controllers/agentController');

const router = express.Router();

// @route POST /api/agents
// @desc Register a new agent (Admin required)
// @access Private/Admin
router.route('/')
    .post(protect, admin, createAgent)
    .get(protect, admin, getAgents);

module.exports = router;