const express = require('express');
const router = express.Router();
const { createJob, getAllJobs, applyJob } = require('../controllers/jobController');
const auth = require('../middleware/auth');

router.post('/create', auth, createJob);
router.get('/all', getAllJobs);
router.post('/apply/:id', auth, applyJob);

module.exports = router;