
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import './Auth.css'

function Auth({ mode = 'login' }) {
  const navigate = useNavigate()
  const isSignup = mode === 'signup'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { display_name: name },
            emailRedirectTo: window.location.origin,
          },
        })

        if (error) throw error

        if (data.session) {
          navigate('/dashboard')
        } else {
          setMessage('Account created! Please check your email to verify your account.')
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) throw error

        navigate('/dashboard')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card">

        <Link to="/" className="auth-brand">
          <span className="brand-mark">B.</span>
          BOOKMIND
        </Link>

        <div className="auth-heading">
          <span className="auth-eyebrow">
            YOUR PERSONAL LEARNING SPACE
          </span>

          <h1>
            {isSignup ? 'Create your account.' : 'Welcome back.'}
          </h1>

          <p>
            {isSignup
              ? 'Start your journey towards meaningful learning.'
              : 'Continue where your learning journey paused.'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {isSignup && (
            <label>
              Full name
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </label>

          {error && <p className="auth-error">{error}</p>}
          {message && <p className="auth-message">{message}</p>}

          <button type="submit" disabled={loading}>
            {loading
              ? 'Please wait...'
              : isSignup
                ? 'Create account ↗'
                : 'Log in ↗'}
          </button>

        </form>

        <p className="auth-switch">
          {isSignup
            ? 'Already have an account? '
            : "Don't have an account? "}

          <Link to={isSignup ? '/login' : '/signup'}>
            {isSignup ? 'Log in' : 'Sign up'}
          </Link>
        </p>

      </div>
    </main>
  )
}

export default Auth