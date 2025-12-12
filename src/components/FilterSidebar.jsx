const FilterSidebar = ({ filters, onFilterChange }) => {
  const accessibilityOptions = [
    'Visual impairment',
    'Hearing impairment',
    'Wheelchair accessible',
    'Neurodivergent friendly',
    'Remote work',
    'Screen reader compatible',
    'Sign language support'
  ]

  const jobTypes = ['Full-time', 'Part-time', 'Remote']

  const handleAccessibilityChange = (option) => {
    const updated = filters.accessibility.includes(option)
      ? filters.accessibility.filter(item => item !== option)
      : [...filters.accessibility, option]
    
    onFilterChange({ ...filters, accessibility: updated })
  }

  const handleJobTypeChange = (type) => {
    const updated = filters.jobType.includes(type)
      ? filters.jobType.filter(item => item !== type)
      : [...filters.jobType, type]
    
    onFilterChange({ ...filters, jobType: updated })
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Filters</h3>
      
      <div className="mb-6">
        <h4 className="font-medium mb-3">Accessibility Features</h4>
        <div className="space-y-2">
          {accessibilityOptions.map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.accessibility.includes(option)}
                onChange={() => handleAccessibilityChange(option)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="ml-2 text-sm text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      </div>
      
      <div className="mb-6">
        <h4 className="font-medium mb-3">Job Type</h4>
        <div className="space-y-2">
          {jobTypes.map((type) => (
            <label key={type} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.jobType.includes(type)}
                onChange={() => handleJobTypeChange(type)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              <span className="ml-2 text-sm text-gray-700">{type}</span>
            </label>
          ))}
        </div>
      </div>
      
      <button
        onClick={() => onFilterChange({ accessibility: [], jobType: [] })}
        className="w-full btn-secondary text-sm"
      >
        Clear All Filters
      </button>
    </div>
  )
}

export default FilterSidebar