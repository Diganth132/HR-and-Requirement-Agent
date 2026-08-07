import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ResumeUpload from './pages/ResumeUpload'
import ResumeAnalysis from './pages/ResumeAnalysis'
import JobMatching from './pages/JobMatching'
import Interview from './pages/Interview'
import CandidateScore from './pages/CandidateScore'
import Admin from './pages/Admin'
import Contact from './pages/Contact'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/resume-upload" element={<ResumeUpload />} />
      <Route path="/resume-analysis" element={<ResumeAnalysis />} />
      <Route path="/job-matching" element={<JobMatching />} />
      <Route path="/interview" element={<Interview />} />
      <Route path="/candidate-score" element={<CandidateScore />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
