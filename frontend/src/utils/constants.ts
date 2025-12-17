// Design System Constants
export const COLORS = {
  black: '#000000',
  red: '#DC2626',
  white: '#FFFFFF',
  gray: {
    50: '#F8F8F8',
    100: '#E5E5E5',
    400: '#A3A3A3',
    600: '#525252',
  }
} as const

export const SPACING = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '48px',
} as const

export const FONT_SIZES = {
  xs: '12px',
  sm: '14px',
  base: '16px',
  lg: '18px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '30px',
} as const

export const JOB_CATEGORIES = [
  'Web Development',
  'Mobile Development',
  'Design',
  'Data Science',
  'DevOps',
  'Product Management',
  'Marketing',
  'Writing',
  'Video Editing',
  'Photography',
] as const

export const JOB_TYPES = [
  'freelance',
  'contract',
  'fulltime',
  'parttime',
] as const

export const AVAILABILITY_STATUS = [
  'available',
  'busy',
  'unavailable',
] as const