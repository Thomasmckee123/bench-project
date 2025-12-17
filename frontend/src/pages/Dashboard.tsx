import { useEffect } from 'react'
import { useFeedStore } from '../stores/feedStore'
import { useAuthStore } from '../stores/authStore'
import { dummyUsers } from '../data/users'
import { PostCard } from '../components/feed/PostCard'
import { CreatePost } from '../components/feed/CreatePost'

const Dashboard = () => {
  const { posts, loadFeed, isLoading } = useFeedStore()
  const { currentUser } = useAuthStore()

  useEffect(() => {
    loadFeed()
  }, [loadFeed])

  if (isLoading && posts.length === 0) {
    return (
      <div className="max-w-2xl mx-auto py-8">
        <div className="animate-pulse space-y-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white rounded-lg shadow p-6 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 bg-gray-200 rounded-full"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-32"></div>
                  <div className="h-3 bg-gray-200 rounded w-20"></div>
                </div>
              </div>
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
    <div className="max-w-2xl mx-auto py-8 space-y-6">
      {/* Create Post */}
      <CreatePost />

      {/* Feed */}
      <div className="space-y-6">
        {posts.map(post => {
          const author = dummyUsers.find(user => user.id === post.authorId)
          if (!author) return null

          return (
            <PostCard 
              key={post.id} 
              post={post} 
              author={author}
              currentUserId={currentUser?.id || ''}
            />
          )
        })}
      </div>

      {/* Load more placeholder */}
      <div className="text-center py-8">
        <p className="text-gray-500">End of feed</p>
      </div>
    </div>
  )
}

export { Dashboard }