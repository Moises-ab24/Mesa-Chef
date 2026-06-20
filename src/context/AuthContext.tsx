import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import {
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth'
import { auth, isFirebaseConfigured } from '@/lib/firebase'

const MAX_ATTEMPTS = 5
const LOCKOUT_MS = 60_000

interface AuthCtx {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const Ctx = createContext<AuthCtx | null>(null)

// Rate limiting client-side: bloquea intentos repetidos por correo.
// No reemplaza protección server-side (Firebase ya limita por IP),
// pero evita fuerza bruta básica desde el mismo navegador.
const attemptLog = new Map<string, { count: number; lockedUntil: number }>()

function checkRateLimit(key: string): void {
  const entry = attemptLog.get(key)
  if (!entry) return
  if (entry.lockedUntil > Date.now()) {
    const secondsLeft = Math.ceil((entry.lockedUntil - Date.now()) / 1000)
    throw new Error(`Demasiados intentos. Esperá ${secondsLeft}s antes de volver a intentar.`)
  }
}

function registerFailedAttempt(key: string): void {
  const entry = attemptLog.get(key) ?? { count: 0, lockedUntil: 0 }
  entry.count += 1
  if (entry.count >= MAX_ATTEMPTS) {
    entry.lockedUntil = Date.now() + LOCKOUT_MS
    entry.count = 0
  }
  attemptLog.set(key, entry)
}

function clearAttempts(key: string): void {
  attemptLog.delete(key)
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false)
      return
    }
    return onAuthStateChanged(auth, u => {
      setUser(u)
      setLoading(false)
    })
  }, [])

  const signIn = async (email: string, password: string) => {
    const key = email.trim().toLowerCase()
    checkRateLimit(key)

    if (!isFirebaseConfigured || !auth) {
      throw new Error('Firebase no está configurado todavía.')
    }

    try {
      await signInWithEmailAndPassword(auth, key, password)
      clearAttempts(key)
    } catch {
      registerFailedAttempt(key)
      throw new Error('Correo o contraseña incorrectos.')
    }
  }

  const signOut = async () => {
    if (!isFirebaseConfigured || !auth) { setUser(null); return }
    await fbSignOut(auth)
  }

  return <Ctx.Provider value={{ user, loading, signIn, signOut }}>{children}</Ctx.Provider>
}

export function useAuth(): AuthCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}