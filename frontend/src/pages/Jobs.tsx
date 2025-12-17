import { useEffect, useState } from 'react'
import { useJobStore } from '../stores/jobStore'
import { JobCard } from '../components/jobs/JobCard'
import { JobFilters } from '../components/jobs/JobFilters'
import { Button, Input } from '../components/ui'
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/24/outline'

const Jobs = () => {
  const { 
    jobs, 
    loadJobs, 
    isLoading, 
    searchQuery, 
    setSearchQuery,
    getFilteredJobs 
  } = useJobStore()
  
  const [localSearch, setLocalSearch] = useState(searchQuery)
  const filteredJobs = getFilteredJobs()

  useEffect(() => {
    loadJobs()
  }, [loadJobs])

  useEffect(() => {
    const debounce = setTimeout(() => {
      setSearchQuery(localSearch)
    }, 300)
    
    return () => clearTimeout(debounce)
  }, [localSearch, setSearchQuery])

  if (isLoading && jobs.length === 0) {
    return (
      <div className="max-w-6xl mx-auto py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-10 bg-gray-200 rounded"></div>
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white rounded-lg shadow p-6 space-y-4">
              <div className="h-6 bg-gray-200 rounded w-1/2"></div>
              <div className="space-y-2">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-black">Find Jobs</h1>
            <p className="text-gray-600 mt-1">
              Discover opportunities that match your skills
            </p>
          </div>
          
          <Button className="md:w-auto">
            <PlusIcon className="h-5 w-5 mr-2" />
            Post a Job
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search jobs by title, company, or skills..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="pl-10 pr-4 py-3 text-lg border-2"
          />
        </div>

        {/* Filters */}
        <JobFilters />
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
          {searchQuery && ` for "${searchQuery}"`}
        </p>
      </div>

      {/* Jobs List */}
      <div className="space-y-6">
        {filteredJobs.length > 0 ? (
          filteredJobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))
        ) : (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <div className="h-24 w-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <MagnifyingGlassIcon className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-black mb-2">No jobs found</h3>
              <p className="text-gray-600">
                Try adjusting your search criteria or browse all available opportunities
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setLocalSearch('')
                  setSearchQuery('')
                }}
              >
                Clear filters
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export { Jobs }