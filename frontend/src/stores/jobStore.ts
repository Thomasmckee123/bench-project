import { create } from 'zustand'
import { Job, JobApplication } from '../types/job'
import { dummyJobs, dummyApplications } from '../data/jobs'

interface JobState {
  jobs: Job[]
  applications: JobApplication[]
  currentJob: Job | null
  searchQuery: string
  selectedCategory: string
  jobType: string
  isLoading: boolean
}

interface JobActions {
  // Job management
  loadJobs: () => Promise<void>
  getJobById: (jobId: string) => Job | undefined
  createJob: (job: Omit<Job, 'id' | 'applications' | 'postedAt'>) => void
  updateJob: (jobId: string, updates: Partial<Job>) => void
  deleteJob: (jobId: string) => void
  
  // Job applications
  applyToJob: (jobId: string, application: Omit<JobApplication, 'id' | 'jobId' | 'appliedAt'>) => void
  updateApplication: (applicationId: string, updates: Partial<JobApplication>) => void
  getApplicationsForJob: (jobId: string) => JobApplication[]
  getUserApplications: (userId: string) => JobApplication[]
  
  // Search and filtering
  setSearchQuery: (query: string) => void
  setSelectedCategory: (category: string) => void
  setJobType: (type: string) => void
  getFilteredJobs: () => Job[]
  
  // Job details
  setCurrentJob: (job: Job | null) => void
}

export const useJobStore = create<JobState & JobActions>((set, get) => ({
  jobs: dummyJobs,
  applications: dummyApplications,
  currentJob: null,
  searchQuery: '',
  selectedCategory: 'all',
  jobType: 'all',
  isLoading: false,

  loadJobs: async () => {
    set({ isLoading: true })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    set({ 
      jobs: dummyJobs,
      isLoading: false 
    })
  },

  getJobById: (jobId: string) => {
    const { jobs } = get()
    return jobs.find(job => job.id === jobId)
  },

  createJob: (jobData) => {
    const { jobs } = get()
    const newJob: Job = {
      ...jobData,
      id: `job-${Date.now()}`,
      applications: [],
      postedAt: new Date().toISOString(),
    }
    
    set({ jobs: [newJob, ...jobs] })
  },

  updateJob: (jobId: string, updates: Partial<Job>) => {
    const { jobs } = get()
    const updatedJobs = jobs.map(job =>
      job.id === jobId ? { ...job, ...updates } : job
    )
    
    set({ jobs: updatedJobs })
  },

  deleteJob: (jobId: string) => {
    const { jobs } = get()
    const filteredJobs = jobs.filter(job => job.id !== jobId)
    set({ jobs: filteredJobs })
  },

  applyToJob: (jobId: string, applicationData) => {
    const { jobs, applications } = get()
    
    const newApplication: JobApplication = {
      ...applicationData,
      id: `app-${Date.now()}`,
      jobId,
      appliedAt: new Date().toISOString(),
    }
    
    // Add application to applications list
    const updatedApplications = [...applications, newApplication]
    
    // Add application ID to job's applications array
    const updatedJobs = jobs.map(job =>
      job.id === jobId
        ? { ...job, applications: [...job.applications, newApplication.id] }
        : job
    )
    
    set({ 
      applications: updatedApplications,
      jobs: updatedJobs 
    })
  },

  updateApplication: (applicationId: string, updates: Partial<JobApplication>) => {
    const { applications } = get()
    const updatedApplications = applications.map(app =>
      app.id === applicationId ? { ...app, ...updates } : app
    )
    
    set({ applications: updatedApplications })
  },

  getApplicationsForJob: (jobId: string) => {
    const { applications } = get()
    return applications.filter(app => app.jobId === jobId)
  },

  getUserApplications: (userId: string) => {
    const { applications } = get()
    return applications.filter(app => app.applicantId === userId)
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query })
  },

  setSelectedCategory: (category: string) => {
    set({ selectedCategory: category })
  },

  setJobType: (type: string) => {
    set({ jobType: type })
  },

  getFilteredJobs: () => {
    const { jobs, searchQuery, selectedCategory, jobType } = get()
    
    return jobs.filter(job => {
      const matchesSearch = searchQuery === '' || 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
      
      const matchesCategory = selectedCategory === 'all' || 
        job.category === selectedCategory
      
      const matchesType = jobType === 'all' || job.type === jobType
      
      return matchesSearch && matchesCategory && matchesType
    })
  },

  setCurrentJob: (job: Job | null) => {
    set({ currentJob: job })
  },
}))