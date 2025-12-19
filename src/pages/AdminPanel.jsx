import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { adminAPI, jobsAPI, companiesAPI } from '../services/api'

const AdminPanel = () => {
  const { user, isAdmin } = useAuth()
  const [stats, setStats] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [jobs, setJobs] = useState([])
  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    description: '',
    requirements: [],
    skillsRequired: [],
    jobType: 'Full-time',
    location: '',
    salaryRange: '',
    accessibilityFeatures: []
  })

  useEffect(() => {
    if (isAdmin) {
      loadDashboardStats()
      loadJobs()
    }
  }, [isAdmin])

  const loadDashboardStats = async () => {
    try {
      const response = await adminAPI.getDashboard()
      setStats(response.data.stats)
    } catch (error) {
      console.error('Failed to load stats:', error)
    }
  }

  const loadJobs = async () => {
    try {
      const response = await adminAPI.getAllJobs()
      setJobs(response.data.jobs || [])
    } catch (error) {
      console.error('Failed to load jobs:', error)
    }
  }

  const createJob = async (e) => {
    e.preventDefault()
    try {
      await jobsAPI.createJob({
        ...newJob,
        requirements: newJob.requirements.filter(r => r.trim()),
        skillsRequired: newJob.skillsRequired.filter(s => s.trim())
      })
      alert('Job created successfully!')
      setNewJob({
        title: '',
        company: '',
        description: '',
        requirements: [],
        skillsRequired: [],
        jobType: 'Full-time',
        location: '',
        salaryRange: '',
        accessibilityFeatures: []
      })
      loadJobs()
    } catch (error) {
      alert('Failed to create job: ' + error.response?.data?.message)
    }
  }

  if (!isAdmin) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
        <p>You need admin privileges to access this page.</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Panel</h1>
      
      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="flex space-x-8">
          {['dashboard', 'jobs', 'create-job'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
            </button>
          ))}
        </nav>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900">Total Users</h3>
            <p className="text-3xl font-bold text-primary">{stats.totalUsers}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900">Total Jobs</h3>
            <p className="text-3xl font-bold text-green-600">{stats.totalJobs}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900">Active Jobs</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.activeJobs}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900">Companies</h3>
            <p className="text-3xl font-bold text-purple-600">{stats.totalCompanies}</p>
          </div>
        </div>
      )}

      {/* Jobs Management Tab */}
      {activeTab === 'jobs' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold">Manage Jobs</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Company</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applications</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {jobs.map((job) => (
                  <tr key={job._id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {job.title}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {job.company}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {job.jobType}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        job.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {job.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {job.applicants?.length || 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create Job Tab */}
      {activeTab === 'create-job' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-6">Create New Job</h2>
          <form onSubmit={createJob} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Title *</label>
                <input
                  type="text"
                  required
                  value={newJob.title}
                  onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Company *</label>
                <input
                  type="text"
                  required
                  value={newJob.company}
                  onChange={(e) => setNewJob({...newJob, company: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
              <textarea
                required
                rows={4}
                value={newJob.description}
                onChange={(e) => setNewJob({...newJob, description: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Job Type *</label>
                <select
                  value={newJob.jobType}
                  onChange={(e) => setNewJob({...newJob, jobType: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Remote">Remote</option>
                  <option value="Contract">Contract</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
                <input
                  type="text"
                  required
                  value={newJob.location}
                  onChange={(e) => setNewJob({...newJob, location: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Salary Range</label>
                <input
                  type="text"
                  placeholder="e.g., $50,000 - $70,000"
                  value={newJob.salaryRange}
                  onChange={(e) => setNewJob({...newJob, salaryRange: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Requirements (comma-separated)
              </label>
              <input
                type="text"
                placeholder="React, JavaScript, CSS"
                value={newJob.requirements.join(', ')}
                onChange={(e) => setNewJob({...newJob, requirements: e.target.value.split(',').map(s => s.trim())})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Skills Required (comma-separated)
              </label>
              <input
                type="text"
                placeholder="Frontend Development, UI/UX"
                value={newJob.skillsRequired.join(', ')}
                onChange={(e) => setNewJob({...newJob, skillsRequired: e.target.value.split(',').map(s => s.trim())})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Accessibility Features
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {[
                  'Visual impairment',
                  'Hearing impairment', 
                  'Wheelchair accessible',
                  'Neurodivergent friendly',
                  'Remote work',
                  'Screen reader compatible',
                  'Sign language support',
                  'Flexible hours'
                ].map((feature) => (
                  <label key={feature} className="flex items-center text-sm">
                    <input
                      type="checkbox"
                      checked={newJob.accessibilityFeatures.includes(feature)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setNewJob({...newJob, accessibilityFeatures: [...newJob.accessibilityFeatures, feature]})
                        } else {
                          setNewJob({...newJob, accessibilityFeatures: newJob.accessibilityFeatures.filter(f => f !== feature)})
                        }
                      }}
                      className="rounded border-gray-300 text-primary focus:ring-primary mr-2"
                    />
                    {feature}
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-primary">
              Create Job
            </button>
          </form>
        </div>
      )}
    </div>
  )
}

export default AdminPanel