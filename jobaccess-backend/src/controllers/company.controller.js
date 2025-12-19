const Company = require('../models/Company');
const { validationResult } = require('express-validator');

exports.createCompany = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors',
        errors: errors.array()
      });
    }

    const company = await Company.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Company created successfully',
      company
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Company with this name already exists'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.getAllCompanies = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      accessibilityFeatures,
      minRating,
      size,
      industry,
      sortBy = 'accessibilityRating',
      sortOrder = 'desc'
    } = req.query;

    const query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { industry: { $regex: search, $options: 'i' } }
      ];
    }

    if (accessibilityFeatures) {
      const features = Array.isArray(accessibilityFeatures) 
        ? accessibilityFeatures 
        : [accessibilityFeatures];
      query.accessibilityFeatures = { $in: features };
    }

    if (minRating) {
      query.accessibilityRating = { $gte: parseFloat(minRating) };
    }

    if (size) {
      query.size = size;
    }

    if (industry) {
      query.industry = { $regex: industry, $options: 'i' };
    }

    const sortOptions = {};
    sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const companies = await Company.find(query)
      .sort(sortOptions)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Company.countDocuments(query);

    res.json({
      success: true,
      count: companies.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      companies
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    res.json({
      success: true,
      company
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.updateCompany = async (req, res) => {
  try {
    const company = await Company.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    res.json({
      success: true,
      message: 'Company updated successfully',
      company
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.deleteCompany = async (req, res) => {
  try {
    const company = await Company.findByIdAndDelete(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    res.json({
      success: true,
      message: 'Company deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.addCompanyReview = async (req, res) => {
  try {
    const { rating, comment, accessibilityAspects } = req.body;

    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    const existingReview = company.reviews.find(
      review => review.user.toString() === req.user.id
    );

    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this company'
      });
    }

    const review = {
      user: req.user.id,
      rating,
      comment,
      accessibilityAspects
    };

    company.reviews.push(review);
    await company.save();

    res.json({
      success: true,
      message: 'Review added successfully',
      review
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.getCompanyReviews = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)
      .populate('reviews.user', 'name');

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    res.json({
      success: true,
      reviews: company.reviews,
      averageRating: company.averageRating
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};

exports.getAccessibilityStats = async (req, res) => {
  try {
    const stats = await Company.aggregate([
      {
        $group: {
          _id: null,
          totalCompanies: { $sum: 1 },
          averageRating: { $avg: '$accessibilityRating' },
          wheelchairAccessible: {
            $sum: {
              $cond: [
                { $in: ['Wheelchair Accessible', '$accessibilityFeatures'] },
                1,
                0
              ]
            }
          },
          remoteWorkAvailable: {
            $sum: {
              $cond: [
                { $in: ['Remote Work Available', '$accessibilityFeatures'] },
                1,
                0
              ]
            }
          },
          signLanguageSupport: {
            $sum: {
              $cond: [
                { $in: ['Has Sign-Language Interpreter', '$accessibilityFeatures'] },
                1,
                0
              ]
            }
          },
          screenReaderCompatible: {
            $sum: {
              $cond: [
                { $in: ['Screen Reader Compatible', '$accessibilityFeatures'] },
                1,
                0
              ]
            }
          }
        }
      }
    ]);

    const result = stats[0] || {
      totalCompanies: 0,
      averageRating: 0,
      wheelchairAccessible: 0,
      remoteWorkAvailable: 0,
      signLanguageSupport: 0,
      screenReaderCompatible: 0
    };

    res.json({
      success: true,
      stats: {
        ...result,
        wheelchairAccessiblePercentage: result.totalCompanies > 0 
          ? Math.round((result.wheelchairAccessible / result.totalCompanies) * 100) 
          : 0,
        remoteWorkPercentage: result.totalCompanies > 0 
          ? Math.round((result.remoteWorkAvailable / result.totalCompanies) * 100) 
          : 0,
        signLanguagePercentage: result.totalCompanies > 0 
          ? Math.round((result.signLanguageSupport / result.totalCompanies) * 100) 
          : 0,
        screenReaderPercentage: result.totalCompanies > 0 
          ? Math.round((result.screenReaderCompatible / result.totalCompanies) * 100) 
          : 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
};