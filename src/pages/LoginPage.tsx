import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import styles from './LoginPage.module.css'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function LoginPage() {
  const { signIn, user, loading } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [error, setError]       = useState('')
  const [busy, setBusy]         = useState(false)

  useEffect(() => {
    if (!loading && user) navigate('/admin', { replace: true })
  }, [user, loading, navigate])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !password) { setError('Completá los dos campos.'); return }
    if (!EMAIL_RE.test(trimmed)) { setError('Ingresá un correo válido.'); return }
    setBusy(true); setError('')
    try {
      await signIn(trimmed, password)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Correo o contraseña incorrectos.')
    } finally {
      setBusy(false)
    }
  }

  if (loading) return null

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <svg className={styles.icon} width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z"/>
          <path d="M6 17h12"/>
        </svg>
        <h1 className={styles.title}>La Mesa del Chef</h1>
        <p className={styles.sub}>Panel de administración</p>

        <form onSubmit={handleSubmit} noValidate className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="em" className={styles.label}>Correo</label>
            <input id="em" type="email" className={styles.input}
              placeholder="admin@gmail.com" value={email}
              onChange={e => { setEmail(e.target.value); setError('') }}
              autoComplete="email" disabled={busy} />
          </div>
          <div className={styles.field}>
            <label htmlFor="pw" className={styles.label}>Contraseña</label>
            <div className={styles.pwWrap}>
              <input id="pw" type={showPw ? 'text' : 'password'} className={styles.input}
                placeholder="••••••••" value={password}
                onChange={e => { setPassword(e.target.value); setError('') }}
                autoComplete="current-password" disabled={busy} />
              <button
                type="button"
                className={styles.pwToggle}
                onClick={() => setShowPw(s => !s)}
                aria-label={showPw ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                tabIndex={-1}
              >
                {showPw ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                )}
              </button>
            </div>
          </div>
          {error && <p className={styles.error} role="alert">{error}</p>}
          <button type="submit" className={styles.btn} disabled={busy}>
            {busy ? <span className={styles.spin} /> : 'Ingresar al panel'}
          </button>
        </form>

        <a href="/menu" className={styles.back}>← Volver al menú</a>
      </div>
    </div>
  )
}