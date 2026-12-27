
import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from './lib/supabase'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loggingOut, setLoggingOut] = useState(false)

  useEffect(() => {
    async function loadUser() {
      try {
        const { data, error } = await supabase.auth.getUser()

        if (error || !data.user) {
          navigate('/login')
          return
        }

        setUser(data.user)

        const { data: profileData, error: profileError } =
          await supabase
            .from('profiles')
            .select('username, display_name')
            .eq('id', data.user.id)
            .single()

        if (profileError) {
          console.error('Profile loading error:', profileError)
        } else {
          setProfile(profileData)
        }

      } catch (err) {
        console.error('Dashboard error:', err)
      } finally {
        setLoading(false)
      }
    }

    loadUser()
  }, [navigate])

  async function handleLogout() {
    if (loggingOut) return

    setLoggingOut(true)

    try {
      const { error } = await supabase.auth.signOut()

      if (error) throw error

      navigate('/login')

    } catch (error) {
      console.error('Logout error:', error)
      setLoggingOut(false)
    }
  }

  if (loading) {
    return (
      <main className="dashboard dashboard-loading">
        <div className="loading-indicator"></div>
        <p>Preparing your learning space...</p>
      </main>
    )
  }

  if (!user) return null

  const displayName =
    profile?.display_name ||
    user.user_metadata?.display_name ||
    user.email?.split('@')[0] ||
    'Learner'

  const initials = displayName
    .trim()
    .split(/\s+/)
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const modules = [
    {
      title: 'My Library',
      description: 'Your personal collection of books and learning resources.',
      icon: '📚',
      number: '01',
      className: 'library-module',
      link: '/Library',
      action: 'Explore library',
      available: true
    },
    {
      title: 'AI Learning',
      description: 'Explore ideas, ask questions and understand complex concepts.',
      icon: '🧠',
      number: '02',
      className: 'ai-module',
      action: 'Coming soon',
      available: false
    },
    {
      title: 'Reflections',
      description: 'Capture your thoughts, notes and important discoveries.',
      icon: '✍️',
      number: '03',
      className: 'reflection-module',
      action: 'Coming soon',
      available: false
    },
    {
      title: 'My Progress',
      description: 'Understand your learning journey and personal achievements.',
      icon: '📊',
      number: '04',
      className: 'progress-module',
      action: 'Coming soon',
      available: false
    }
  ]

  return (
    <main className="dashboard">

      {/* NAVIGATION */}
      <nav className="dashboard-nav">

        <Link to="/dashboard" className="dashboard-brand">
          <span className="brand-mark">B.</span>
          <span>BOOKMIND</span>
        </Link>

        <div className="dashboard-nav-right">

          <div className="dashboard-user">
            <div className="dashboard-avatar">
              {initials}
            </div>

            <div className="dashboard-user-details">
              <strong>{displayName}</strong>
              <span>Personal workspace</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="logout-button"
            disabled={loggingOut}
          >
            {loggingOut ? 'Logging out...' : 'Log out ↗'}
          </button>

        </div>
      </nav>

      {/* MAIN CONTENT */}
      <section className="dashboard-content">

        {/* HERO */}
        <header className="dashboard-hero">

          <div className="hero-copy">

            <span className="dashboard-eyebrow">
              <span className="eyebrow-dot"></span>
              YOUR PERSONAL LEARNING SPACE
            </span>

            <h1>
              Welcome back,
              <span className="hero-name"> {displayName}.</span>
            </h1>

            <p>
              Every page brings a new possibility.
              What will you discover today?
            </p>

            <div className="hero-actions">
              <Link to="/Library" className="hero-primary-button">
                <span>Explore your library</span>
                <span>↗</span>
              </Link>
            </div>

          </div>

          {/* DECORATIVE BOOK ART */}
          <div className="hero-decoration" aria-hidden="true">
            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>
            <div className="hero-glow"></div>
            <span className="hero-book-icon">📖</span>
            <span className="hero-spark spark-one">✦</span>
            <span className="hero-spark spark-two">✧</span>
          </div>

        </header>

        {/* WORKSPACE */}
        <section className="dashboard-workspace">

          <div className="section-heading">

            <div>
              <span className="section-overline">
                YOUR WORKSPACE
              </span>

              <h2>Explore your world.</h2>

              <p>
                Everything you need to make learning meaningful.
              </p>
            </div>

            <span className="workspace-label">
              FOUR LEARNING SPACES
            </span>

          </div>

          {/* MODULE CARDS */}
          <div className="dashboard-grid">

            {modules.map(module => {
              const cardContent = (
                <>
                  <div className="module-top">

                    <span className="module-icon">
                      {module.icon}
                    </span>

                    <span className="module-number">
                      {module.number}
                    </span>

                  </div>

                  <div className="module-content">
                    <h3>{module.title}</h3>
                    <p>{module.description}</p>
                  </div>

                  <div className="module-bottom">
                    <span className="module-action">
                      {module.action}
                    </span>

                    <span className="module-arrow">
                      {module.available ? '↗' : '→'}
                    </span>
                  </div>
                </>
              )

              return module.available ? (
                <Link
                  to={module.link}
                  key={module.number}
                  className={`dashboard-card ${module.className}`}
                >
                  {cardContent}
                </Link>
              ) : (
                <article
                  key={module.number}
                  className={`dashboard-card ${module.className} module-upcoming`}
                >
                  {cardContent}
                </article>
              )
            })}

          </div>

        </section>

        {/* QUICK ACCESS */}
        <section className="dashboard-quick-section">

          <div className="quick-heading">
            <span className="section-overline">
              GET STARTED
            </span>

            <h2>Make your next move.</h2>
          </div>

          <Link to="/Library" className="quick-library-card">

            <div className="quick-library-icon">
              +
            </div>

            <div className="quick-library-copy">
              <h3>Build your knowledge collection</h3>

              <p>
                Upload a PDF and add another resource
                to your personal library.
              </p>
            </div>

            <span className="quick-library-arrow">
              ↗
            </span>

          </Link>

        </section>

        {/* ACCOUNT FOOTER */}
        <footer className="dashboard-footer">

          <div className="footer-brand">

            <span className="brand-mark">B.</span>

            <div>
              <strong>BOOKMIND</strong>
              <span>Your space to learn and grow.</span>
            </div>

          </div>

          <div className="dashboard-account">

            <span>ACCOUNT</span>

            <strong>{user.email}</strong>

            {profile?.username && (
              <span className="account-username">
                @{profile.username}
              </span>
            )}

          </div>

        </footer>

      </section>

    </main>
  )
}

export default Dashboard
