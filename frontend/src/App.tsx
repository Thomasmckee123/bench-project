import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Dashboard } from './pages/Dashboard'
import { Jobs } from './pages/Jobs'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/messages" element={<div className="py-8 text-center text-gray-600">Messages page coming soon...</div>} />
            <Route path="/network" element={<div className="py-8 text-center text-gray-600">Network page coming soon...</div>} />
            <Route path="/profile" element={<div className="py-8 text-center text-gray-600">Profile page coming soon...</div>} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App