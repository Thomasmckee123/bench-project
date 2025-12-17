import { Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import { Avatar, Button } from '../ui'
import { 
  HomeIcon, 
  BriefcaseIcon, 
  ChatBubbleLeftRightIcon, 
  UserGroupIcon,
  BellIcon
} from '@heroicons/react/24/outline'

const Navbar = () => {
  const location = useLocation()
  const { currentUser, logout } = useAuthStore()

  const navigation = [
    { name: 'Feed', href: '/', icon: HomeIcon },
    { name: 'Jobs', href: '/jobs', icon: BriefcaseIcon },
    { name: 'Messages', href: '/messages', icon: ChatBubbleLeftRightIcon },
    { name: 'Network', href: '/network', icon: UserGroupIcon },
  ]

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true
    if (path !== '/' && location.pathname.startsWith(path)) return true
    return false
  }

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <div className="h-8 w-8 bg-black rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="ml-2 text-xl font-bold text-black">ProConnect</span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex flex-col items-center py-2 px-1 text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? 'text-black border-b-2 border-black'
                      : 'text-gray-500 hover:text-black'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                  <span className="mt-1">{item.name}</span>
                </Link>
              )
            })}
          </div>

          {/* Right side - User menu */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <button className="p-2 text-gray-500 hover:text-black transition-colors">
              <BellIcon className="h-6 w-6" />
            </button>

            {/* User avatar and menu */}
            <div className="flex items-center space-x-3">
              <Avatar
                src={currentUser?.avatar}
                alt={currentUser?.firstName}
                fallback={`${currentUser?.firstName?.[0]}${currentUser?.lastName?.[0]}`}
                size="md"
              />
              
              <div className="hidden md:block">
                <Link 
                  to="/profile"
                  className="text-sm font-medium text-black hover:text-gray-600 transition-colors"
                >
                  {currentUser?.firstName} {currentUser?.lastName}
                </Link>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="hidden md:block"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="flex justify-around py-2 bg-gray-50 border-t border-gray-200">
          {navigation.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex flex-col items-center py-2 px-3 text-xs font-medium transition-colors ${
                  isActive(item.href) ? 'text-black' : 'text-gray-500'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="mt-1">{item.name}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

export { Navbar }