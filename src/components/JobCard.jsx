import { Link } from 'react-router-dom'

const JobCard = ({ job }) => {
  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{job.title}</h3>
          <p className="text-gray-600">{job.company}</p>
        </div>
        <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">
          {job.jobType || job.type}
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-600">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {job.location}
        </div>
        <div className="flex items-center text-sm text-gray-600">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
          </svg>
          {job.salaryRange || job.salary || 'Salary not specified'}
        </div>
      </div>
      
      <div className="mb-4">
        <p className="text-sm text-gray-500 mb-2">Accessibility Features:</p>
        <div className="flex flex-wrap gap-1">
          {(job.accessibilityFeatures || job.accessibility || []).map((feature, index) => (
            <span
              key={index}
              className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full"
            >
              {feature}
            </span>
          ))}
        </div>
        
        {job.matchReasons && job.matchReasons.length > 0 && (
          <div className="mt-2">
            <p className="text-sm text-green-600 mb-1">Why this matches you:</p>
            <ul className="text-xs text-green-700 space-y-1">
              {job.matchReasons.map((reason, index) => (
                <li key={index}>• {reason}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      
      <div className="flex justify-between items-center">
        <div className="flex flex-col items-start">
          <span className="text-sm text-gray-500">
            Posted {job.posted || new Date(job.createdAt).toLocaleDateString()}
          </span>
          {job.recommendationScore && (
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full mt-1">
              {Math.round(job.recommendationScore)}% match
            </span>
          )}
        </div>
        <Link
          to={`/jobs/${job._id || job.id}`}
          className="btn-primary text-sm px-4 py-2"
        >
          View Details
        </Link>
      </div>
    </div>
  )
}

export default JobCard