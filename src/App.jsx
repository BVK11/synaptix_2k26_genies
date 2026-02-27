import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import AssessmentPage from './pages/AssessmentPage.jsx'
import ExploreCareersPage from './pages/ExploreCareersPage.jsx'
import Cg3Page from './pages/Cg3Page.jsx'
import Cg4Page from './pages/Cg4Page.jsx'
import PrivateRoute from './components/PrivateRoute.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/assessment" element={<PrivateRoute><AssessmentPage /></PrivateRoute>} />
        <Route path="/explore" element={<PrivateRoute><ExploreCareersPage /></PrivateRoute>} />

        <Route path="/cg3" element={<PrivateRoute><Cg3Page /></PrivateRoute>} />
        <Route path="/cg4" element={<PrivateRoute><Cg4Page /></PrivateRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
