import { useState, useEffect } from 'react'
import JobCard from '../components/JobCard'
import FilterSidebar from '../components/FilterSidebar'
import { jobsAPI } from '../services/api'
import { useAuth } from '../context/AuthContext'

const Jobs = () => {
  const [jobs, setJobs] = useState([])
  const [filteredJobs, setFilteredJobs] = useState([])
  const [recommendedJobs, setRecommendedJobs] = useState([])
  const [filters, setFilters] = useState({
    accessibility: [],
    jobType: []
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [showRecommended, setShowRecommended] = useState(false)
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    fetchJobs()
    if (isAuthenticated) {
      fetchRecommendedJobs()
    }
  }, [isAuthenticated])

  const fetchJobs = async () => {
    try {
      const response = await jobsAPI.getAllJobs()
      setJobs(response.data.jobs || [])
      setFilteredJobs(response.data.jobs || [])
    } catch (error) {
      console.error('Failed to fetch jobs:', error)
      setJobs([])
      setFilteredJobs([])
    } finally {
      setLoading(false)
    }
  }

  const fetchRecommendedJobs = async () => {
    try {
      const response = await jobsAPI.getRecommendedJobs()
      setRecommendedJobs(response.data.jobs || [])
    } catch (error) {
      console.error('Failed to fetch recommended jobs:', error)
    }
  }

  useEffect(() => {
    let filtered = showRecommended ? recommendedJobs : jobs

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by accessibility features
    if (filters.accessibility.length > 0) {
      filtered = filtered.filter(job =>
        filters.accessibility.some(filter =>
          job.accessibilityFeatures?.some(feature =>
            feature.toLowerCase().includes(filter.toLowerCase())
          )
        )
      )
    }

    // Filter by job type
    if (filters.jobType.length > 0) {
      filtered = filtered.filter(job =>
        filters.jobType.includes(job.jobType)
      )
    }

    setFilteredJobs(filtered)
  }, [jobs, recommendedJobs, filters, searchTerm, showRecommended])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Find Your Perfect Job</h1>
        <p className="text-gray-600 mb-6">
          Discover inclusive job opportunities that match your skills and accessibility needs.
        </p>
        
        {/* Search Bar */}
        <div className="space-y-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search jobs, companies, or locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <svg
              className="absolute left-3 top-3.5 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          {isAuthenticated && recommendedJobs.length > 0 && (
            <div className="flex gap-2">
              <button
                onClick={() => setShowRecommended(false)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  !showRecommended ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                All Jobs
              </button>
              <button
                onClick={() => setShowRecommended(true)}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  showRecommended ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                🤖 Recommended for You ({recommendedJobs.length})
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <FilterSidebar filters={filters} onFilterChange={setFilters} />
        </div>

        {/* Job Listings */}
        <div className="lg:col-span-3">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">
              {showRecommended ? (
                <>Showing {filteredJobs.length} recommended jobs</>
              ) : (
                <>Showing {filteredJobs.length} of {jobs.length} jobs</>
              )}
            </p>
            <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent">
              <option>Sort by: Most Recent</option>
              <option>Sort by: Salary (High to Low)</option>
              <option>Sort by: Salary (Low to High)</option>
              <option>Sort by: Company Name</option>
            </select>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Loading jobs...</p>
            </div>
          ) : filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
              <p className="text-gray-600">
                {showRecommended 
                  ? 'No recommended jobs match your criteria. Try viewing all jobs.' 
                  : 'Try adjusting your search criteria or filters.'}
              </p>
              {!isAuthenticated && (
                <p className="text-primary mt-2">Login to see personalized job recommendations!</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Jobs