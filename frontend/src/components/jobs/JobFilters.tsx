import { useJobStore } from '../../stores/jobStore'
import { JOB_CATEGORIES, JOB_TYPES } from '../../utils/constants'
import { Badge } from '../ui'

const JobFilters = () => {
  const { 
    selectedCategory, 
    jobType, 
    setSelectedCategory, 
    setJobType 
  } = useJobStore()

  const categories = ['all', ...JOB_CATEGORIES]
  const types = ['all', ...JOB_TYPES]

  return (
    <div className="space-y-4">
      {/* Job Type Filter */}
      <div>
        <h4 className="text-sm font-medium text-black mb-2">Job Type</h4>
        <div className="flex flex-wrap gap-2">
          {types.map(type => (
            <button
              key={type}
              onClick={() => setJobType(type)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                jobType === type
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type === 'all' ? 'All Types' : type.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="text-sm font-medium text-black mb-2">Category</h4>
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category === 'all' ? 'All Categories' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Active Filters Summary */}
      {(selectedCategory !== 'all' || jobType !== 'all') && (
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Active filters:</span>
          {selectedCategory !== 'all' && (
            <Badge variant="outline">
              {selectedCategory}
            </Badge>
          )}
          {jobType !== 'all' && (
            <Badge variant="outline">
              {jobType.replace('_', ' ')}
            </Badge>
          )}
          <button
            onClick={() => {
              setSelectedCategory('all')
              setJobType('all')
            }}
            className="text-sm text-red-600 hover:underline"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  )
}

export { JobFilters }