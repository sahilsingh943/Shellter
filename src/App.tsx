import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom'
import { AboutPage } from './components/About'
import { AuthPage } from './components/Auth'
import { BrowserHub } from './components/BrowserHub'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Navbar } from './components/Navbar'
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/sign-in" element={<AuthPage key="sign-in" mode="sign-in" />} />
        <Route path="/sign-up" element={<AuthPage key="sign-up" mode="sign-up" />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/shell-store" element={<ShellStorePage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
