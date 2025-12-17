import { useState } from 'react'
import { useAuthStore } from '../../stores/authStore'
import { useFeedStore } from '../../stores/feedStore'
import { Avatar, Button, Card, CardContent } from '../ui'
import { 
  PhotoIcon, 
  VideoCameraIcon, 
  DocumentTextIcon, 
  BriefcaseIcon 
} from '@heroicons/react/24/outline'

const CreatePost = () => {
  const { currentUser } = useAuthStore()
  const { createPost } = useFeedStore()
  const [content, setContent] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = () => {
    if (!content.trim() || !currentUser) return

    createPost({
      authorId: currentUser.id,
      content: content.trim(),
      images: [],
      type: 'text',
      tags: [],
    })

    setContent('')
    setIsExpanded(false)
  }

  const postOptions = [
    { icon: PhotoIcon, label: 'Photo', color: 'text-blue-600' },
    { icon: VideoCameraIcon, label: 'Video', color: 'text-green-600' },
    { icon: DocumentTextIcon, label: 'Article', color: 'text-orange-600' },
    { icon: BriefcaseIcon, label: 'Job', color: 'text-purple-600' },
  ]

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex space-x-3">
          <Avatar 
            src={currentUser?.avatar}
            alt={`${currentUser?.firstName} ${currentUser?.lastName}`}
            size="md"
          />
          
          <div className="flex-1">
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              placeholder="What's on your mind?"
              className="w-full resize-none border-0 p-0 text-lg placeholder-gray-500 focus:ring-0 focus:outline-none"
              rows={isExpanded ? 4 : 1}
            />

            {isExpanded && (
              <div className="mt-4 space-y-4">
                {/* Post Options */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {postOptions.map((option) => {
                      const Icon = option.icon
                      return (
                        <button
                          key={option.label}
                          className={`flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors ${option.color}`}
                        >
                          <Icon className="h-5 w-5" />
                          <span className="text-sm font-medium text-gray-700">{option.label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="text-sm text-gray-500">
                    Share with your network
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setIsExpanded(false)
                        setContent('')
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      disabled={!content.trim()}
                    >
                      Post
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export { CreatePost }