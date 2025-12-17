# Professional Platform Development Guidelines

## Project Overview
Building a professional networking and gig platform that combines LinkedIn and Fiverr functionality. Users can:
- Find and offer contract/gig work
- Send/receive payments through the platform
- Apply for full-time positions
- Conduct interviews
- Post about completed work
- Record and showcase work portfolio
- Network professionally

## Development Principles

### 1. Component Reusability
- **ALWAYS** create reusable components for common UI elements
- Use composition over inheritance
- Create compound components for complex UI patterns
- Maintain a shared component library in `src/components/ui/`

### 2. State Management
- Use **Zustand** for all global state
- Create focused stores for different domains (auth, jobs, messages, etc.)
- **NO prop drilling** - use Zustand stores instead
- Keep components compact by extracting logic to custom hooks

### 3. Error Handling & Validation
- Use **Zod** for all data validation
- Create reusable validation schemas
- Handle errors gracefully with user-friendly messages
- Validate at boundaries (API responses, form inputs)

### 4. Design System
- **Color Palette**: Black (#000000), Red (#DC2626), White (#FFFFFF)
- Use Tailwind utility classes consistently
- Create design tokens for spacing, typography, shadows
- Maintain visual consistency across all components

### 5. Code Quality
- Use descriptive naming conventions (no abbreviations)
- Comment **only** complex business logic functions
- Keep functions small and focused
- Use TypeScript strictly (no `any` types)

## Commands for Building Features

### /create-auth-system
Sets up complete authentication with login, register, profile management
- Creates auth store with Zustand
- Builds login/register forms with Zod validation
- Sets up protected route components
- Creates user profile components

### /create-job-marketplace
Builds the gig/contract job marketplace
- Job listing and search functionality
- Job posting forms for companies
- Application system
- Job categories and filtering

### /create-messaging-system
Implements real-time messaging between users
- Direct messaging between freelancers and companies
- Message threads and history
- File sharing capabilities
- Notification system

### /create-payment-system
Sets up payment processing interface
- Payment forms and validation
- Transaction history
- Escrow system simulation
- Invoice generation

### /create-portfolio-system
Builds work showcase and portfolio features
- Project gallery and documentation
- Work history tracking
- Skills and endorsements
- Reviews and ratings

### /create-interview-system
Implements interview scheduling and management
- Calendar integration
- Video call interface (UI only for now)
- Interview feedback forms
- Scheduling system

### /create-networking-features
Builds social networking functionality
- User connections and networking
- Professional feed/timeline
- Company pages and profiles
- Industry news and updates

## File Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── auth/         # Authentication components
│   ├── jobs/         # Job-related components
│   ├── messaging/    # Chat and messaging
│   ├── payments/     # Payment components
│   ├── portfolio/    # Portfolio showcase
│   ├── interviews/   # Interview management
│   └── networking/   # Social features
├── stores/
│   ├── authStore.ts
│   ├── jobStore.ts
│   ├── messageStore.ts
│   ├── paymentStore.ts
│   └── portfolioStore.ts
├── types/
│   ├── user.ts
│   ├── job.ts
│   ├── message.ts
│   └── payment.ts
├── utils/
│   ├── validation/   # Zod schemas
│   ├── api/          # API helpers
│   └── constants.ts  # App constants
└── pages/
    ├── Dashboard.tsx
    ├── Jobs.tsx
    ├── Messages.tsx
    ├── Profile.tsx
    └── Company.tsx
```

## Component Patterns

### UI Components
```typescript
// Always create reusable UI components
const Button = ({ variant, size, children, ...props }) => {
  return (
    <button 
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]}`}
      {...props}
    >
      {children}
    </button>
  )
}
```

### State Usage
```typescript
// Use Zustand for state, not prop drilling
const JobCard = ({ jobId }: { jobId: string }) => {
  const job = useJobStore(state => state.getJobById(jobId))
  const applyToJob = useJobStore(state => state.applyToJob)
  
  return (
    <Card>
      <h3>{job.title}</h3>
      <Button onClick={() => applyToJob(jobId)}>Apply</Button>
    </Card>
  )
}
```

### Validation
```typescript
// Use Zod for all data validation
const JobApplicationSchema = z.object({
  coverLetter: z.string().min(50, 'Cover letter must be at least 50 characters'),
  hourlyRate: z.number().min(1, 'Hourly rate required'),
  availability: z.enum(['immediate', 'within_week', 'within_month'])
})
```

## Dummy Data Strategy
- Create realistic dummy data that represents the full feature set
- Use consistent IDs and relationships between entities
- Include edge cases (empty states, long text, etc.)
- Store dummy data in `src/data/` directory

## Quick Start Commands

### Initialize Core Features
```bash
# Run these commands in order to build the complete platform
/create-auth-system
/create-job-marketplace  
/create-messaging-system
/create-payment-system
/create-portfolio-system
/create-interview-system
/create-networking-features
```

### Development Workflow
```bash
npm run dev          # Start development server
npm run test:watch   # Run tests in watch mode
npm run build        # Build for production
npm run lint         # Check code quality
```

## Design Tokens

### Colors
- Primary: Black (#000000)
- Accent: Red (#DC2626) 
- Background: White (#FFFFFF)
- Gray Scale: #F8F8F8, #E5E5E5, #A3A3A3, #525252

### Typography
- Headings: Inter font family, bold weights
- Body: Inter font family, regular weight
- Code: Mono font family

### Spacing
- Base unit: 4px (1 in Tailwind)
- Component padding: 16px (4 in Tailwind)
- Section margins: 32px (8 in Tailwind)