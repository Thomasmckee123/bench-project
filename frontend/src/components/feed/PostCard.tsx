import { useState } from 'react'
import { Post } from '../../types/post'
import { User } from '../../types/user'
import { useFeedStore } from '../../stores/feedStore'
import { Avatar, Badge, Button, Card, CardContent } from '../ui'
import { 
  HeartIcon, 
  ChatBubbleOvalLeftIcon, 
  ShareIcon,
  EllipsisHorizontalIcon 
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'

interface PostCardProps {
  post: Post
  author: User
  currentUserId: string
}

const PostCard = ({ post, author, currentUserId }: PostCardProps) => {
  const { likePost, unlikePost, sharePost, getCommentsForPost } = useFeedStore()
  const [showComments, setShowComments] = useState(false)
  
  const isLiked = post.likes.includes(currentUserId)
  const comments = getCommentsForPost(post.id)

  const handleLike = () => {
    if (isLiked) {
      unlikePost(post.id, currentUserId)
    } else {
      likePost(post.id, currentUserId)
    }
  }

  const handleShare = () => {
    sharePost(post.id, currentUserId)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))
    
    if (diffInHours < 24) {
      return `${diffInHours}h`
    } else {
      const diffInDays = Math.floor(diffInHours / 24)
      return `${diffInDays}d`
    }
  }

  const getPostTypeVariant = (type: Post['type']) => {
    switch (type) {
      case 'project': return 'default'
      case 'achievement': return 'secondary'
      case 'job_update': return 'outline'
      default: return 'secondary'
    }
  }

  return (
    <Card>
      <CardContent className="p-0">
        {/* Post Header */}
        <div className="p-6 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Avatar 
                src={author.avatar}
                alt={`${author.firstName} ${author.lastName}`}
                size="md"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-black">
                    {author.firstName} {author.lastName}
                  </h3>
                  {author.isVerified && (
                    <div className="w-4 h-4 bg-red-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                  )}
                </div>
                <p className="text-sm text-gray-500">{author.title} • {formatDate(post.createdAt)}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {post.type !== 'text' && (
                <Badge variant={getPostTypeVariant(post.type)}>
                  {post.type.replace('_', ' ')}
                </Badge>
              )}
              <Button variant="ghost" size="sm">
                <EllipsisHorizontalIcon className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Post Content */}
        <div className="px-6 pb-4">
          <p className="text-black leading-relaxed">{post.content}</p>
          
          {/* Project Details */}
          {post.projectDetails && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-black mb-2">{post.projectDetails.title}</h4>
              <p className="text-sm text-gray-600 mb-3">{post.projectDetails.description}</p>
              <div className="flex flex-wrap gap-2 mb-2">
                {post.projectDetails.technologies.map(tech => (
                  <Badge key={tech} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-gray-500">
                Duration: {post.projectDetails.duration} 
                {post.projectDetails.client && ` • Client: ${post.projectDetails.client}`}
              </p>
            </div>
          )}

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span key={tag} className="text-red-600 text-sm hover:underline cursor-pointer">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Post Images */}
        {post.images.length > 0 && (
          <div className="px-6 pb-4">
            <div className="grid gap-2">
              {post.images.length === 1 ? (
                <img 
                  src={post.images[0]} 
                  alt="Post content"
                  className="w-full rounded-lg object-cover max-h-96"
                />
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {post.images.slice(0, 4).map((image, index) => (
                    <div key={index} className="relative">
                      <img 
                        src={image} 
                        alt={`Post content ${index + 1}`}
                        className="w-full h-48 rounded-lg object-cover"
                      />
                      {index === 3 && post.images.length > 4 && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                          <span className="text-white font-semibold">+{post.images.length - 4}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Post Actions */}
        <div className="px-6 py-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <button
                onClick={handleLike}
                className={`flex items-center space-x-2 transition-colors ${
                  isLiked ? 'text-red-600' : 'text-gray-500 hover:text-red-600'
                }`}
              >
                {isLiked ? (
                  <HeartSolidIcon className="h-5 w-5" />
                ) : (
                  <HeartIcon className="h-5 w-5" />
                )}
                <span className="text-sm font-medium">{post.likes.length}</span>
              </button>

              <button
                onClick={() => setShowComments(!showComments)}
                className="flex items-center space-x-2 text-gray-500 hover:text-black transition-colors"
              >
                <ChatBubbleOvalLeftIcon className="h-5 w-5" />
                <span className="text-sm font-medium">{comments.length}</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center space-x-2 text-gray-500 hover:text-black transition-colors"
              >
                <ShareIcon className="h-5 w-5" />
                <span className="text-sm font-medium">{post.shares.length}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        {showComments && comments.length > 0 && (
          <div className="border-t border-gray-100">
            {comments.slice(0, 3).map(comment => {
              // In real app, fetch user data using comment.authorId
              return (
                <div key={comment.id} className="px-6 py-3 border-b border-gray-50 last:border-b-0">
                  <div className="flex space-x-3">
                    <Avatar size="sm" fallback="U" />
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-medium text-black">User {comment.authorId.slice(-1)} </span>
                        {comment.content}
                      </p>
                      <div className="flex items-center space-x-4 mt-1">
                        <span className="text-xs text-gray-500">{formatDate(comment.createdAt)}</span>
                        <button className="text-xs text-gray-500 hover:text-black">Like</button>
                        <button className="text-xs text-gray-500 hover:text-black">Reply</button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
            
            {comments.length > 3 && (
              <div className="px-6 py-3">
                <button className="text-sm text-red-600 hover:underline">
                  View all {comments.length} comments
                </button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export { PostCard }