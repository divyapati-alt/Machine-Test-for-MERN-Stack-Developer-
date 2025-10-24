// server/routes/listRoutes.js

const express = require('express');
const { protect, admin } = require('../middleware/auth');
const { uploadList, getAgentTasks, getDistributedLists } = require('../controllers/listController');

const router = express.Router();

// Multer setup will go here for file handling

// @route POST /api/lists/upload
// @desc Upload CSV/XLSX and distribute to agents (Admin required)
// @access Private/Admin
router.post('/upload', protect, admin, uploadList);

// @route GET /api/lists/my-tasks
// @desc Get tasks assigned to the currently logged-in agent (Agent required)
// @access Private/Agent
router.get('/my-tasks', protect, getAgentTasks);

// @route GET /api/lists
// @desc Get all lists/distribution overview (Admin required)
// @access Private/Admin
router.get('/', protect, admin, getDistributedLists);

module.exports = router;