import { Job } from '../../types/job'
import { useJobStore } from '../../stores/jobStore'
import { useAuthStore } from '../../stores/authStore'
import { Card, CardContent, Badge, Button, Avatar } from '../ui'
import { 
  ClockIcon, 
  MapPinIcon, 
  CurrencyDollarIcon,
  CalendarIcon,
  ExclamationTriangleIcon,
  StarIcon
} from '@heroicons/react/24/outline'

interface JobCardProps {
  job: Job
}

const JobCard = ({ job }: JobCardProps) => {
  const { applyToJob, getUserApplications } = useJobStore()
  const { currentUser } = useAuthStore()
  
  const userApplications = getUserApplications(currentUser?.id || '')
  const hasApplied = userApplications.some(app => app.jobId === job.id)

  const handleApply = () => {
    if (!currentUser || hasApplied) return
    
    applyToJob(job.id, {
      applicantId: currentUser.id,
      coverLetter: 'I am interested in this position and would like to apply.',
      proposedRate: job.budget.type === 'hourly' ? job.budget.min : undefined,
      estimatedHours: job.budget.type === 'fixed' ? 40 : undefined,
      portfolio: currentUser.portfolioItems,
      status: 'pending',
    })
  }

  const formatBudget = (budget: Job['budget']) => {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: budget.currency,
      minimumFractionDigits: 0,
    })

    if (budget.type === 'salary') {
      return `${formatter.format(budget.min)} - ${formatter.format(budget.max)} /year`
    }
    
    if (budget.type === 'hourly') {
      return `${formatter.format(budget.min)} - ${formatter.format(budget.max)} /hour`
    }
    
    return `${formatter.format(budget.min)} - ${formatter.format(budget.max)} fixed`
  }

  const formatTimePosted = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 24) {
      return `${diffInHours}h ago`
    } else {
      const diffInDays = Math.floor(diffInHours / 24)
      return `${diffInDays}d ago`
    }
  }

  const getJobTypeColor = (type: Job['type']) => {
    switch (type) {
      case 'fulltime': return 'bg-green-100 text-green-800'
      case 'contract': return 'bg-blue-100 text-blue-800'
      case 'freelance': return 'bg-purple-100 text-purple-800'
      case 'parttime': return 'bg-orange-100 text-orange-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1 space-y-4">
            {/* Job Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <Avatar 
                  src={job.companyLogo}
                  alt={job.company}
                  fallback={job.company[0]}
                  size="md"
                />
                <div>
                  <h3 className="text-xl font-semibold text-black hover:text-red-600 cursor-pointer">
                    {job.title}
                  </h3>
                  <p className="text-gray-600">{job.company}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {job.featured && (
                  <div className="flex items-center space-x-1 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                    <StarIcon className="h-3 w-3" />
                    <span>Featured</span>
                  </div>
                )}
                {job.urgent && (
                  <div className="flex items-center space-x-1 bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                    <ExclamationTriangleIcon className="h-3 w-3" />
                    <span>Urgent</span>
                  </div>
                )}
              </div>
            </div>

            {/* Job Details */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <CurrencyDollarIcon className="h-4 w-4" />
                <span>{formatBudget(job.budget)}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <MapPinIcon className="h-4 w-4" />
                <span>{job.remote ? 'Remote' : job.location}</span>
              </div>
              
              {job.duration && (
                <div className="flex items-center space-x-1">
                  <ClockIcon className="h-4 w-4" />
                  <span>{job.duration}</span>
                </div>
              )}
              
              <div className="flex items-center space-x-1">
                <CalendarIcon className="h-4 w-4" />
                <span>{formatTimePosted(job.postedAt)}</span>
              </div>
            </div>

            {/* Job Description */}
            <p className="text-gray-800 leading-relaxed">
              {job.description.length > 200 
                ? `${job.description.substring(0, 200)}...` 
                : job.description}
            </p>

            {/* Skills and Category */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Badge className={getJobTypeColor(job.type)}>
                  {job.type.replace('_', ' ')}
                </Badge>
                <Badge variant="outline">
                  {job.category}
                </Badge>
              </div>

              <div className="flex flex-wrap gap-2">
                {job.skills.slice(0, 6).map(skill => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {job.skills.length > 6 && (
                  <Badge variant="secondary" className="text-xs">
                    +{job.skills.length - 6} more
                  </Badge>
                )}
              </div>
            </div>

            {/* Application Count and Deadline */}
            <div className="flex items-center justify-between text-sm text-gray-600">
              <div>
                {job.applications.length} applicant{job.applications.length !== 1 ? 's' : ''}
              </div>
              {job.deadline && (
                <div className="flex items-center space-x-1">
                  <span>Deadline:</span>
                  <span className="font-medium">
                    {new Date(job.deadline).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Action Button */}
          <div className="flex-shrink-0">
            {hasApplied ? (
              <Button variant="outline" disabled>
                Applied
              </Button>
            ) : (
              <Button onClick={handleApply}>
                Apply Now
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export { JobCard }