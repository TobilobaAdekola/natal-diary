import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AuthLayout from './pages/auth/AuthLayout'
import SignIn from './pages/auth/SignIn'
import SignUp from './pages/auth/SignUp'
import AboutYou from './pages/auth/AboutYou'
import AboutBaby from './pages/auth/AboutBaby'
import Recap from './pages/auth/Recap'
import AppLayout from './pages/app/AppLayout'
import Dashboard from './pages/app/Dashboard'
import Journey from './pages/app/Journey'
import Symptoms from './pages/app/Symptoms'
import Appointments from './pages/app/Appointments'
import Articles from './pages/app/Articles'
import Settings from './pages/app/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/app" replace />} />
        <Route path="/auth" element={<AuthLayout />}>
          <Route index element={<Navigate to="/auth/signin" replace />} />
          <Route path="signin" element={<SignIn />} />
          <Route path="signup" element={<SignUp />} />
          <Route path="about-you" element={<AboutYou />} />
          <Route path="about-baby" element={<AboutBaby />} />
          <Route path="recap" element={<Recap />} />
        </Route>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="journey" element={<Journey />} />
          <Route path="symptoms" element={<Symptoms />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="resources" element={<Articles />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/app" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
