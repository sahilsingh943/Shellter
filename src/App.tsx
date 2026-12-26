import { BrowserRouter, Outlet, Route, Routes, useNavigate } from 'react-router-dom'
import { AboutPage } from './components/About'
import { AuthPage } from './components/Auth'
import { BrowserHub } from './components/BrowserHub'
import { DashboardPage } from './components/Dashboard'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Navbar } from './components/Navbar'
import { RegionsPage } from './components/Regions'
import { ShellStorePage } from './components/ShellStore'

function LandingPage() {
  const navigate = useNavigate()

  function exploreShelter() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('browser-hub')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero onPrimaryClick={() => navigate('/sign-up')} onSecondaryClick={exploreShelter} />
        <BrowserHub />
        <HowItWorks />
      </main>
    </>
  )
}

/** Every page except sign in, sign up and the dashboard ends with the footer. */
function WithFooter() {
  return (
    <>
      <Outlet />
      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/sign-in" element={<AuthPage key="sign-in" mode="sign-in" />} />
        <Route path="/sign-up" element={<AuthPage key="sign-up" mode="sign-up" />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route element={<WithFooter />}>
          <Route path="/about" element={<AboutPage />} />
          <Route path="/shell-store" element={<ShellStorePage />} />
          <Route path="/infra/regions" element={<RegionsPage />} />
          <Route path="*" element={<LandingPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
