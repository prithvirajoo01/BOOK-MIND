
import { Link } from 'react-router-dom'
import './App.css'

const features = [
  {
    icon: '📖',
    title: 'Read without limits',
    description: 'Build your personal library, discover books and continue reading from where you left off.',
    tag: 'SMART READING',
  },
  {
    icon: '✦',
    title: 'Understand with AI',
    description: 'Ask questions, clarify difficult concepts and receive explanations grounded in your book.',
    tag: 'SARVAM AI',
  },
  {
    icon: '🧠',
    title: 'Remember what matters',
    description: 'Turn chapters into summaries, quizzes and meaningful learning reflections.',
    tag: 'ACTIVE LEARNING',
  },
  {
    icon: '🔥',
    title: 'Stay consistent',
    description: 'Build reading streaks, earn XP and celebrate every learning milestone.',
    tag: 'DAILY PROGRESS',
  },
]

function App() {
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="app-shell">
      <nav className="navbar">
        <a className="brand" href="#home">
          <span className="brand-mark">B.</span>
          BOOKMIND
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="login-link">
            Log in
          </Link>

          <Link to="/signup" className="signup-button">
            Get started <span>↗</span>
          </Link>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow" />

          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot" />
              YOUR PERSONAL AI LEARNING COMPANION
            </div>

            <h1>
              Don't just read.
              <br />
              <span>Understand.</span>
              <br />
              Remember.
            </h1>

            <p className="hero-description">
              A better way to learn from every book.
              Read, explore ideas with AI, test your knowledge
              and build a habit that lasts.
            </p>

            <div className="hero-actions">
              <Link to="/signup" className="primary-button">
                Start your journey <span>↗</span>
              </Link>

              <button
                type="button"
                className="secondary-button"
                onClick={scrollToFeatures}
              >
                Explore features <span>↓</span>
              </button>
            </div>

            <div className="hero-note">
              <span>✦</span> Read at your pace. Grow every day.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-label">YOUR LEARNING SPACE</div>

            <div className="book-scene">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />

              <div className="floating-note note-top">
                <span>✦</span> AI is ready to help
              </div>

              <div className="main-book">
                <div className="book-spine" />

                <div className="book-cover">
                  <div className="book-symbol">B.</div>
                  <div className="book-lines" />

                  <div className="book-title">
                    THE ART OF
                    <br />
                    LEARNING
                  </div>

                  <div className="book-subtitle">
                    READ · THINK · REMEMBER
                  </div>
                </div>

                <div className="book-pages" />
              </div>

              <div className="floating-note note-bottom">
                <span>🔥</span>
                <div>
                  <strong>7 day streak</strong>
                  <small>Keep the momentum</small>
                </div>
              </div>
            </div>

            <div className="visual-footer">
              <span>READ</span>
              <span>✦</span>
              <span>UNDERSTAND</span>
              <span>✦</span>
              <span>GROW</span>
            </div>
          </div>
        </section>

        <section className="stats-strip">
          <div>
            <strong>01</strong>
            <span>READ WITH PURPOSE</span>
          </div>

          <div>
            <strong>02</strong>
            <span>LEARN WITH AI</span>
          </div>

          <div>
            <strong>03</strong>
            <span>BUILD CONSISTENCY</span>
          </div>

          <div>
            <strong>04</strong>
            <span>GROW EVERY DAY</span>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <div className="eyebrow">A NEW WAY TO LEARN</div>

            <h2>
              Everything you need to
              <br />
              <span>make knowledge last.</span>
            </h2>

            <p>
              More than a digital bookshelf. A complete experience
              built around the way you learn.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature, index) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-top">
                  <span className="feature-icon">{feature.icon}</span>
                  <span className="feature-number">0{index + 1}</span>
                </div>

                <div className="feature-tag">{feature.tag}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <span className="feature-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="experience-copy">
            <div className="eyebrow">LEARNING THAT STICKS</div>

            <h2>
              Turn every reading session into
              <span> real progress.</span>
            </h2>

            <p>
              Read a chapter. Ask the AI. Challenge yourself with questions.
              Write down your thoughts. Every session becomes another step
              towards lasting knowledge.
            </p>

            <Link to="/signup" className="primary-button">
              Begin learning <span>↗</span>
            </Link>
          </div>

          <div className="progress-preview">
            <div className="preview-header">
              <div>
                <span className="preview-label">YOUR DAILY PROGRESS</span>
                <h3>Keep growing.</h3>
              </div>

              <span className="preview-flame">🔥</span>
            </div>

            <div className="streak-display">
              <strong>07</strong>

              <div>
                <b>Day streak</b>
                <small>Consistency creates progress.</small>
              </div>
            </div>

            <div className="week-row">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                <div className="week-day" key={i}>
                  <div className={i < 6 ? 'day-circle completed' : 'day-circle'}>
                    {i < 6 ? '✓' : '·'}
                  </div>
                  <small>{day}</small>
                </div>
              ))}
            </div>

            <div className="xp-panel">
              <div>
                <span>KNOWLEDGE POINTS</span>
                <strong>850 XP</strong>
              </div>

              <span className="xp-icon">✦</span>
            </div>
          </div>
        </section>

        <section className="final-cta" id="signup">
          <div className="eyebrow">
            YOUR NEXT CHAPTER STARTS HERE
          </div>

          <h2>
            Make every page
            <br />
            <span>count.</span>
          </h2>

          <p>
            Discover a smarter, more meaningful way to read and learn.
          </p>

          <Link to="/signup" className="primary-button">
            Join BOOKMIND <span>↗</span>
          </Link>
        </section>
      </main>

      <footer id="about">
        <a className="brand" href="#home">
          <span className="brand-mark">B.</span>
          BOOKMIND
        </a>

        <span>Read. Understand. Remember. Grow.</span>
        <span>© 2026 BOOKMIND</span>
      </footer>
    </div>
  )
}

export default App
