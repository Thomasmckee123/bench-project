import { create } from 'zustand'
import { Post, Comment } from '../types/post'
import { dummyPosts, dummyComments } from '../data/posts'

interface FeedState {
  posts: Post[]
  comments: Comment[]
  isLoading: boolean
  hasMorePosts: boolean
}

interface FeedActions {
  // Posts management
  loadFeed: () => Promise<void>
  loadMorePosts: () => Promise<void>
  createPost: (post: Omit<Post, 'id' | 'likes' | 'comments' | 'shares' | 'createdAt' | 'updatedAt'>) => void
  updatePost: (postId: string, updates: Partial<Post>) => void
  deletePost: (postId: string) => void
  
  // Post interactions
  likePost: (postId: string, userId: string) => void
  unlikePost: (postId: string, userId: string) => void
  sharePost: (postId: string, userId: string) => void
  
  // Comments management
  addComment: (postId: string, comment: Omit<Comment, 'id' | 'likes' | 'replies' | 'createdAt'>) => void
  updateComment: (commentId: string, updates: Partial<Comment>) => void
  deleteComment: (commentId: string) => void
  likeComment: (commentId: string, userId: string) => void
  unlikeComment: (commentId: string, userId: string) => void
  getCommentsForPost: (postId: string) => Comment[]
  
  // Feed filtering
  getPostsByUser: (userId: string) => Post[]
  getPostsByType: (type: Post['type']) => Post[]
}

export const useFeedStore = create<FeedState & FeedActions>((set, get) => ({
  posts: dummyPosts,
  comments: dummyComments,
  isLoading: false,
  hasMorePosts: true,

  loadFeed: async () => {
    set({ isLoading: true })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    set({ 
      posts: dummyPosts,
      isLoading: false 
    })
  },

  loadMorePosts: async () => {
    set({ isLoading: true })
    
    // Simulate loading more posts
    await new Promise(resolve => setTimeout(resolve, 800))
    
    // In a real app, this would load additional posts
    set({ 
      isLoading: false,
      hasMorePosts: false 
    })
  },

  createPost: (postData) => {
    const { posts } = get()
    const newPost: Post = {
      ...postData,
      id: `post-${Date.now()}`,
      likes: [],
      comments: [],
      shares: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    
    set({ posts: [newPost, ...posts] })
  },

  updatePost: (postId: string, updates: Partial<Post>) => {
    const { posts } = get()
    const updatedPosts = posts.map(post =>
      post.id === postId 
        ? { ...post, ...updates, updatedAt: new Date().toISOString() }
        : post
    )
    
    set({ posts: updatedPosts })
  },

  deletePost: (postId: string) => {
    const { posts, comments } = get()
    const filteredPosts = posts.filter(post => post.id !== postId)
    const filteredComments = comments.filter(comment => comment.postId !== postId)
    
    set({ 
      posts: filteredPosts,
      comments: filteredComments 
    })
  },

  likePost: (postId: string, userId: string) => {
    const { posts } = get()
    const updatedPosts = posts.map(post =>
      post.id === postId && !post.likes.includes(userId)
        ? { ...post, likes: [...post.likes, userId] }
        : post
    )
    
    set({ posts: updatedPosts })
  },

  unlikePost: (postId: string, userId: string) => {
    const { posts } = get()
    const updatedPosts = posts.map(post =>
      post.id === postId
        ? { ...post, likes: post.likes.filter(id => id !== userId) }
        : post
    )
    
    set({ posts: updatedPosts })
  },

  sharePost: (postId: string, userId: string) => {
    const { posts } = get()
    const updatedPosts = posts.map(post =>
      post.id === postId && !post.shares.includes(userId)
        ? { ...post, shares: [...post.shares, userId] }
        : post
    )
    
    set({ posts: updatedPosts })
  },

  addComment: (postId: string, commentData) => {
    const { comments, posts } = get()
    
    const newComment: Comment = {
      ...commentData,
      id: `comment-${Date.now()}`,
      likes: [],
      replies: [],
      createdAt: new Date().toISOString(),
    }
    
    // Add comment to comments list
    const updatedComments = [...comments, newComment]
    
    // Add comment ID to post's comments array
    const updatedPosts = posts.map(post =>
      post.id === postId
        ? { ...post, comments: [...post.comments, newComment.id] }
        : post
    )
    
    set({ 
      comments: updatedComments,
      posts: updatedPosts 
    })
  },

  updateComment: (commentId: string, updates: Partial<Comment>) => {
    const { comments } = get()
    const updatedComments = comments.map(comment =>
      comment.id === commentId ? { ...comment, ...updates } : comment
    )
    
    set({ comments: updatedComments })
  },

  deleteComment: (commentId: string) => {
    const { comments, posts } = get()
    const comment = comments.find(c => c.id === commentId)
    
    if (!comment) return
    
    // Remove comment from comments list
    const filteredComments = comments.filter(c => c.id !== commentId)
    
    // Remove comment ID from post's comments array
    const updatedPosts = posts.map(post =>
      post.id === comment.postId
        ? { ...post, comments: post.comments.filter(id => id !== commentId) }
        : post
    )
    
    set({ 
      comments: filteredComments,
      posts: updatedPosts 
    })
  },

  likeComment: (commentId: string, userId: string) => {
    const { comments } = get()
    const updatedComments = comments.map(comment =>
      comment.id === commentId && !comment.likes.includes(userId)
        ? { ...comment, likes: [...comment.likes, userId] }
        : comment
    )
    
    set({ comments: updatedComments })
  },

  unlikeComment: (commentId: string, userId: string) => {
    const { comments } = get()
    const updatedComments = comments.map(comment =>
      comment.id === commentId
        ? { ...comment, likes: comment.likes.filter(id => id !== userId) }
        : comment
    )
    
    set({ comments: updatedComments })
  },

  getCommentsForPost: (postId: string) => {
    const { comments } = get()
    return comments.filter(comment => comment.postId === postId)
  },

  getPostsByUser: (userId: string) => {
    const { posts } = get()
    return posts.filter(post => post.authorId === userId)
  },

  getPostsByType: (type: Post['type']) => {
    const { posts } = get()
    return posts.filter(post => post.type === type)
  },
}))