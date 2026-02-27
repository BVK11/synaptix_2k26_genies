import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type EducationLevel = '10TH' | 'INTER' | 'BTECH' | 'GRADUATE' | 'JOB_SEEKER'

export interface AuthUser {
  email: string
  educationLevel: EducationLevel
}

interface AuthContextValue {
  user: AuthUser | null
  loading: boolean
  isLoggedIn: boolean
  login: (email: string, educationLevel: EducationLevel) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

const STORAGE_KEY = 'careerverse_session'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      setLoading(false)
      return
    }
    try {
      const parsed = JSON.parse(raw) as { email: string; education_level: EducationLevel; isLoggedIn: boolean }
      if (parsed.isLoggedIn && parsed.email && parsed.education_level) {
        setUser({ email: parsed.email, educationLevel: parsed.education_level })
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY)
    } finally {
      setLoading(false)
    }
  }, [])

  const login = (email: string, educationLevel: EducationLevel) => {
    const session = { email, education_level: educationLevel, isLoggedIn: true }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    setUser({ email, educationLevel })
  }

  const logout = () => {
    window.localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      isLoggedIn: !!user,
      login,
      logout,
    }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

