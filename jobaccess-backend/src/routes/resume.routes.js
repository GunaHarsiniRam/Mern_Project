const express = require('express');
const { body } = require('express-validator');
const {
  createOrUpdateResume,
  getMyResume,
  getResumeById,
  toggleResumeVisibility,
  deleteResume,
  searchResumes
} = require('../controllers/resume.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.get('/search', protect, searchResumes);
router.get('/me', protect, getMyResume);
router.get('/:id', protect, getResumeById);

router.post('/', protect, [
  body('personalInfo.name').notEmpty().withMessage('Name is required'),
  body('personalInfo.email').isEmail().withMessage('Valid email is required'),
  body('skills').optional().isArray().withMessage('Skills must be an array'),
  body('experience').optional().isArray().withMessage('Experience must be an array'),
  body('education').optional().isArray().withMessage('Education must be an array')
], createOrUpdateResume);

router.put('/', protect, createOrUpdateResume);
router.patch('/visibility', protect, toggleResumeVisibility);
router.delete('/', protect, deleteResume);

module.exports = router;