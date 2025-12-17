import { forwardRef } from 'react'
import { cn } from '../../utils/cn'

interface AvatarProps {
  src?: string
  alt?: string
  fallback?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt = '', fallback, size = 'md', className }, ref) => {
    const sizes = {
      sm: 'h-8 w-8',
      md: 'h-10 w-10',
      lg: 'h-16 w-16',
      xl: 'h-20 w-20',
    }

    const textSizes = {
      sm: 'text-xs',
      md: 'text-sm', 
      lg: 'text-lg',
      xl: 'text-xl',
    }

    return (
      <div
        ref={ref}
        className={cn(
          'relative flex shrink-0 overflow-hidden rounded-full',
          sizes[size],
          className
        )}
      >
        {src ? (
          <img
            className="aspect-square h-full w-full object-cover"
            src={src}
            alt={alt}
          />
        ) : (
          <div className={cn(
            'flex h-full w-full items-center justify-center rounded-full bg-gray-100',
            textSizes[size]
          )}>
            {fallback || alt.charAt(0).toUpperCase() || '?'}
          </div>
        )}
      </div>
    )
  }
)

Avatar.displayName = 'Avatar'

export { Avatar }