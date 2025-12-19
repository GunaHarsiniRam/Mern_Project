const express = require('express');
const {
  getDashboardStats,
  getAllUsers,
  updateUserRole,
  deleteUser,
  getAllJobsAdmin,
  toggleJobStatus,
  getJobApplications,
  updateApplicationStatus
} = require('../controllers/admin.controller');
const { protect } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');

const router = express.Router();

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));

// Dashboard
router.get('/dashboard', getDashboardStats);

// User management
router.get('/users', getAllUsers);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);

// Job management
router.get('/jobs', getAllJobsAdmin);
router.patch('/jobs/:id/toggle-status', toggleJobStatus);
router.get('/jobs/:id/applications', getJobApplications);
router.put('/jobs/:jobId/applications/:applicantId/status', updateApplicationStatus);

module.exports = router;