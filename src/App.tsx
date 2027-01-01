import { useEffect } from 'react'
import { BrowserRouter, Outlet, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { AboutPage } from './components/About'
import { AuthPage } from './components/Auth'
import { BlogPage, PostPage } from './components/Blog'
import { BrowserHub } from './components/BrowserHub'
import { DashboardPage } from './components/Dashboard'
import { DocsPage, GuidePage } from './components/Docs'
import { EarlyAccessPage } from './components/EarlyAccess'
import { Explore } from './components/Explore'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { Navbar } from './components/Navbar'
import { NotFoundPage } from './components/NotFound'
import { PrivacyPage } from './components/Privacy'
import { RegionsPage } from './components/Regions'
import { LinuxPage } from './components/Linux'
import { MacPage } from './components/Mac'
import { macDemo, SandboxPage, windowsDemo } from './components/Sandbox'
import { ShellStorePage } from './components/ShellStore'
import { SupportPage } from './components/Support'
import { TermsPage } from './components/Terms'
import { UseCases } from './components/UseCases'
import { WindowsPage } from './components/Windows'

function scrollToSection(id: string) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
}

function LandingPage() {
  const navigate = useNavigate()
  const { hash, key } = useLocation()

  // The router does not scroll to #links itself; `key` also covers a second click on the same one.
  useEffect(() => {
    if (hash) scrollToSection(hash.slice(1))
  }, [hash, key])

  return (
    <>
      <Navbar />
      <main>
        <Hero onPrimaryClick={() => navigate('/early-access')} onSecondaryClick={() => scrollToSection('browser-hub')} />
        <BrowserHub />
        <UseCases />
        <HowItWorks />
        <Explore />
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
        <Route path="/forgot-password" element={<AuthPage key="forgot-password" mode="forgot-password" />} />
        <Route path="/reset-password" element={<AuthPage key="reset-password" mode="reset-password" />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/operating-systems/windows/try" element={<SandboxPage key="windows" demo={windowsDemo} />} />
        <Route path="/operating-systems/mac/try" element={<SandboxPage key="mac" demo={macDemo} />} />
        <Route element={<WithFooter />}>
          <Route path="/early-access" element={<EarlyAccessPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/shell-store" element={<ShellStorePage />} />
          <Route path="/infra/regions" element={<RegionsPage />} />
          <Route path="/help/support-ticket" element={<SupportPage />} />
          <Route path="/operating-systems/windows" element={<WindowsPage />} />
          <Route path="/operating-systems/mac" element={<MacPage />} />
          <Route path="/operating-systems/linux" element={<LinuxPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<PostPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/docs/:slug" element={<GuidePage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/" element={<LandingPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
