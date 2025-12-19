const express = require('express');
const { body } = require('express-validator');
const {
  createJob,
  getAllJobs,
  getJobById,
  getRecommendedJobs,
  applyToJob,
  updateJob,
  deleteJob
} = require('../controllers/job.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

const router = express.Router();

router.get('/', getAllJobs);
router.get('/recommended', protect, getRecommendedJobs);
router.get('/:id', getJobById);

router.post('/', protect, authorize('admin'), [
  body('title').notEmpty().withMessage('Job title is required'),
  body('company').notEmpty().withMessage('Company name is required'),
  body('description').notEmpty().withMessage('Job description is required'),
  body('requirements').isArray({ min: 1 }).withMessage('At least one requirement is needed'),
  body('skillsRequired').isArray({ min: 1 }).withMessage('At least one skill is required'),
  body('jobType').isIn(['Full-time', 'Part-time', 'Remote', 'Contract']).withMessage('Invalid job type'),
  body('location').notEmpty().withMessage('Location is required'),
  body('accessibilityFeatures').isArray().withMessage('Accessibility features must be an array')
], createJob);

router.put('/:id', protect, updateJob);
router.delete('/:id', protect, deleteJob);
router.post('/:id/apply', protect, applyToJob);

module.exports = router;