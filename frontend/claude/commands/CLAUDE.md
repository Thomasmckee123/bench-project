# Claude Commands for React Frontend Setup

## Claude Slash Commands

### /setup-react-frontend
Automatically sets up a complete React frontend with Vite, Zustand, Tailwind, Vitest, and Zod

## Initial Setup Commands

### Create React + Vite Project
```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
```

### Install Core Dependencies
```bash
npm install zustand zod @tanstack/react-query @tanstack/react-router
npm install -D @types/node
```

### Install Tailwind CSS
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Install Vitest for Testing
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

### Install Nodemon for Development
```bash
npm install -D nodemon
```

## Development Commands

### Start Development Server
```bash
npm run dev
```

### Start with Nodemon (if configured)
```bash
npx nodemon --exec "npm run dev"
```

### Run Tests
```bash
npm run test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

### Type Check
```bash
npx tsc --noEmit
```

## Configuration Files to Update

### Tailwind Config (tailwind.config.js)
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Vite Config (vite.config.ts) - Add test configuration
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
```

### Package.json Scripts to Add
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

## Project Structure Commands

### Create Folder Structure
```bash
mkdir -p src/{components,hooks,store,types,utils,test,pages,api,lib}
```

### Create Basic Files
```bash
touch src/store/index.ts
touch src/types/index.ts
touch src/utils/validation.ts
touch src/utils/api.ts
touch src/lib/queryClient.ts
touch src/test/setup.ts
touch src/hooks/index.ts
touch src/components/index.ts
```

## Quick Start Sequence
Run these commands in order to set up the complete project:

```bash
# 1. Create project
npm create vite@latest frontend -- --template react-ts
cd frontend

# 2. Install all dependencies
npm install zustand zod @tanstack/react-query @tanstack/react-router
npm install -D @types/node tailwindcss postcss autoprefixer vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom nodemon

# 3. Initialize Tailwind
npx tailwindcss init -p

# 4. Create folder structure
mkdir -p src/{components,hooks,store,types,utils,test,pages,api,lib}

# 5. Create basic files
touch src/store/index.ts src/types/index.ts src/utils/validation.ts src/utils/api.ts src/lib/queryClient.ts src/test/setup.ts src/hooks/index.ts src/components/index.ts

# 6. Start development
npm run dev
```