import { create } from 'zustand'
import { User } from '../types/user'
import { dummyUsers, getCurrentUser } from '../data/users'

interface AuthState {
  currentUser: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

interface AuthActions {
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
  followUser: (userId: string) => void
  unfollowUser: (userId: string) => void
  connectWithUser: (userId: string) => void
}

export const useAuthStore = create<AuthState & AuthActions>((set, get) => ({
  currentUser: getCurrentUser(),
  isAuthenticated: true,
  isLoading: false,

  login: async (email: string, _password: string) => {
    set({ isLoading: true })
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const user = dummyUsers.find(u => u.email === email)
    if (user) {
      set({ 
        currentUser: user, 
        isAuthenticated: true, 
        isLoading: false 
      })
    } else {
      set({ isLoading: false })
      throw new Error('Invalid credentials')
    }
  },

  logout: () => {
    set({ 
      currentUser: null, 
      isAuthenticated: false 
    })
  },

  updateProfile: (updates: Partial<User>) => {
    const { currentUser } = get()
    if (!currentUser) return

    const updatedUser = { ...currentUser, ...updates }
    set({ currentUser: updatedUser })
  },

  followUser: (userId: string) => {
    const { currentUser } = get()
    if (!currentUser || currentUser.following.includes(userId)) return

    const updatedUser = {
      ...currentUser,
      following: [...currentUser.following, userId]
    }
    set({ currentUser: updatedUser })
  },

  unfollowUser: (userId: string) => {
    const { currentUser } = get()
    if (!currentUser) return

    const updatedUser = {
      ...currentUser,
      following: currentUser.following.filter(id => id !== userId)
    }
    set({ currentUser: updatedUser })
  },

  connectWithUser: (userId: string) => {
    const { currentUser } = get()
    if (!currentUser || currentUser.connections.includes(userId)) return

    const updatedUser = {
      ...currentUser,
      connections: [...currentUser.connections, userId]
    }
    set({ currentUser: updatedUser })
  },
}))