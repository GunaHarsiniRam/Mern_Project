const express = require('express');
const { body } = require('express-validator');
const {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
  addCompanyReview,
  getCompanyReviews,
  getAccessibilityStats
} = require('../controllers/company.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

const router = express.Router();

router.get('/', getAllCompanies);
router.get('/stats', getAccessibilityStats);
router.get('/:id', getCompanyById);
router.get('/:id/reviews', getCompanyReviews);

router.post('/', protect, authorize('admin'), [
  body('name').notEmpty().withMessage('Company name is required'),
  body('description').notEmpty().withMessage('Company description is required'),
  body('size').isIn(['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+']).withMessage('Invalid company size'),
  body('industry').notEmpty().withMessage('Industry is required'),
  body('accessibilityRating').isFloat({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('accessibilityFeatures').isArray().withMessage('Accessibility features must be an array')
], createCompany);

router.put('/:id', protect, authorize('admin'), updateCompany);
router.delete('/:id', protect, authorize('admin'), deleteCompany);

router.post('/:id/reviews', protect, [
  body('rating').isFloat({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('comment').optional().isLength({ max: 500 }).withMessage('Comment must be less than 500 characters')
], addCompanyReview);

module.exports = router;