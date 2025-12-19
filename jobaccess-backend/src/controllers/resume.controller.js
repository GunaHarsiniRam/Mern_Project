const Resume = require('../models/Resume');
const { validationResult } = require('express-validator');

exports.createOrUpdateResume = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors',
        errors: errors.array()
      });
    }

    const resumeData = {
      ...req.body,
      user: req.user.id
    };

    let resume = await Resume.findOne({ user: req.user.id });

    if (resume) {
      resume = await Resume.findOneAndUpdate(
        { user: req.user.id },
        resumeData,
        { new: true, runValidators: true }
      ).populate('user', 'name email');
    } else {
      resume = await Resume.create(resumeData);
      await resume.populate('user', 'name email');
    }

    res.json({
      success: true,
      message: resume.isNew ? 'Resume created successfully' : 'Resume updated successfully',
      resume
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.getMyResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user.id }).populate('user', 'name email');

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    res.json({
      success: true,
      resume
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id).populate('user', 'name email');

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    if (!resume.isPublic && resume.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this resume'
      });
    }

    res.json({
      success: true,
      resume
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.toggleResumeVisibility = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user.id });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    resume.isPublic = !resume.isPublic;
    await resume.save();

    res.json({
      success: true,
      message: `Resume is now ${resume.isPublic ? 'public' : 'private'}`,
      isPublic: resume.isPublic
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.deleteResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user.id });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    await Resume.findByIdAndDelete(resume._id);

    res.json({
      success: true,
      message: 'Resume deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.searchResumes = async (req, res) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to search resumes'
      });
    }

    const {
      page = 1,
      limit = 10,
      skills,
      accessibilityNeeds,
      experience
    } = req.query;

    const query = { isPublic: true };

    if (skills) {
      const skillsArray = Array.isArray(skills) ? skills : [skills];
      query['skills.name'] = { $in: skillsArray };
    }

    if (accessibilityNeeds) {
      const needsArray = Array.isArray(accessibilityNeeds) ? accessibilityNeeds : [accessibilityNeeds];
      query.accessibilityNeeds = { $in: needsArray };
    }

    if (experience) {
      query['experience.title'] = { $regex: experience, $options: 'i' };
    }

    const resumes = await Resume.find(query)
      .populate('user', 'name email')
      .sort({ lastUpdated: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Resume.countDocuments(query);

    res.json({
      success: true,
      count: resumes.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      resumes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};