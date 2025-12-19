import { useState, useEffect } from 'react'
import { companiesAPI } from '../services/api'

const CompanyRatings = () => {
  const [companies, setCompanies] = useState([])
  const [sortBy, setSortBy] = useState('rating')
  const [filterFeature, setFilterFeature] = useState('All')

  const features = [
    'All',
    'Wheelchair Accessible',
    'Remote Work Available',
    'Has Sign-Language Interpreter',
    'Screen Reader Compatible'
  ]

  useEffect(() => {
    fetchCompanies()
  }, [])

  const fetchCompanies = async () => {
    try {
      const response = await companiesAPI.getAllCompanies()
      setCompanies(response.data.companies || [])
    } catch (error) {
      console.error('Failed to fetch companies:', error)
      setCompanies([])
    }
  }

  const filteredAndSortedCompanies = companies
    .filter(company => 
      filterFeature === 'All' || (company.accessibilityFeatures || company.features || []).includes(filterFeature)
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return (b.accessibilityRating || b.rating) - (a.accessibilityRating || a.rating)
        case 'name':
          return a.name.localeCompare(b.name)
        case 'employees':
          return (b.size || b.employees || '').localeCompare(a.size || a.employees || '')
        default:
          return 0
      }
    })

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${
          index < rating ? 'text-yellow-400' : 'text-gray-300'
        }`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))
  }

  const getFeatureIcon = (feature) => {
    const icons = {
      'Wheelchair Accessible': '♿',
      'Remote Work Available': '🏠',
      'Has Sign-Language Interpreter': '🤟',
      'Screen Reader Compatible': '👁️'
    }
    return icons[feature] || '✓'
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Company Accessibility Ratings
        </h1>
        <p className="text-gray-600 mb-6">
          Discover companies committed to creating inclusive and accessible workplaces. 
          Our ratings are based on accessibility features, employee feedback, and inclusive practices.
        </p>
      </div>

      {/* Filters and Sorting */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Filter by Feature
            </label>
            <select
              value={filterFeature}
              onChange={(e) => setFilterFeature(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {features.map((feature) => (
                <option key={feature} value={feature}>
                  {feature}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sort by
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="rating">Accessibility Rating</option>
              <option value="name">Company Name</option>
              <option value="employees">Company Size</option>
            </select>
          </div>
        </div>
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAndSortedCompanies.map((company) => (
          <div key={company.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            {/* Company Header */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {company.name}
                </h3>
                <p className="text-sm text-gray-600">{company.location?.headquarters || company.location}</p>
                <p className="text-sm text-gray-500">{company.size || company.employees} employees</p>
              </div>
              <div className="text-right">
                <div className="flex items-center mb-1">
                  {renderStars(company.accessibilityRating || company.rating)}
                </div>
                <span className="text-sm font-medium text-gray-700">
                  {company.accessibilityRating || company.rating}/5
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-700 text-sm mb-4">
              {company.description}
            </p>

            {/* Accessibility Features */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">
                Accessibility Features:
              </h4>
              <div className="space-y-1">
                {(company.accessibilityFeatures || company.features || []).map((feature, index) => (
                  <div key={index} className="flex items-center text-sm text-gray-700">
                    <span className="mr-2">{getFeatureIcon(feature)}</span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <button className="w-full btn-primary text-sm">
              View Company Details
            </button>
          </div>
        ))}
      </div>

      {/* Rating Criteria */}
      <div className="mt-16 bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          How We Rate Companies
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-xl">♿</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Physical Accessibility</h3>
            <p className="text-sm text-gray-600">
              Wheelchair access, accessible restrooms, and barrier-free environments.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-xl">👁️</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Digital Accessibility</h3>
            <p className="text-sm text-gray-600">
              Screen reader compatibility, high contrast displays, and accessible software.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-xl">🤟</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Communication Support</h3>
            <p className="text-sm text-gray-600">
              Sign language interpreters, assistive listening devices, and communication aids.
            </p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-xl">🏠</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Flexible Work Options</h3>
            <p className="text-sm text-gray-600">
              Remote work opportunities, flexible schedules, and adaptive work arrangements.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="mt-12 bg-primary text-white rounded-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-4">Accessibility in Numbers</h2>
          <p className="text-blue-100">
            See how companies are improving accessibility across different areas.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-bold mb-2">85%</div>
            <div className="text-blue-100">Offer Remote Work</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">72%</div>
            <div className="text-blue-100">Wheelchair Accessible</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">68%</div>
            <div className="text-blue-100">Screen Reader Compatible</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">45%</div>
            <div className="text-blue-100">Sign Language Support</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompanyRatings