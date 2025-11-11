"use client"

import * as React from "react"
import { type ThemeProviderProps } from "next-themes/dist/types"

// NOTE: We are not using next-themes library as requested
// but keeping the props for compatibility if it is added later.
// This is a custom lightweight theme provider.

type CustomThemeProviderProps = {
  children: React.ReactNode
  attribute?: string
  defaultTheme?: string
  enableSystem?: boolean
  disableTransitionOnChange?: boolean
}

const ThemeContext = React.createContext<{
  theme: string
  setTheme: (theme: string) => void
} | undefined>(undefined)

export function ThemeProvider({
  children,
  defaultTheme = "system",
  ...props
}: CustomThemeProviderProps) {
  const [theme, setThemeState] = React.useState(defaultTheme)

  React.useEffect(() => {
    const isLocalStorageAvailable = typeof window !== 'undefined' && window.localStorage;
    const storedTheme = isLocalStorageAvailable ? localStorage.getItem("theme") : null
    if (storedTheme) {
      setThemeState(storedTheme)
    }
  }, [])

  const setTheme = (newTheme: string) => {
    const isLocalStorageAvailable = typeof window !== 'undefined' && window.localStorage;

    if (newTheme === "system") {
      if(isLocalStorageAvailable) localStorage.removeItem("theme")
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light"
      document.documentElement.classList.remove("light", "dark")
      document.documentElement.classList.add(systemTheme)
      setThemeState("system")
      return
    }

    if(isLocalStorageAvailable) localStorage.setItem("theme", newTheme)
    document.documentElement.classList.remove("light", "dark")
    document.documentElement.classList.add(newTheme)
    setThemeState(newTheme)
  }

  React.useEffect(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
    
    const handleSystemThemeChange = (e: MediaQueryListEvent) => {
      if (theme === "system") {
        const newColorScheme = e.matches ? "dark" : "light"
        document.documentElement.classList.remove("light", "dark")
        document.documentElement.classList.add(newColorScheme)
      }
    }

    systemTheme.addEventListener("change", handleSystemThemeChange)

    if (theme !== "system") {
        document.documentElement.classList.remove("light", "dark")
        document.documentElement.classList.add(theme)
    } else {
        const systemColorScheme = systemTheme.matches ? "dark" : "light"
        document.documentElement.classList.remove("light", "dark")
        document.documentElement.classList.add(systemColorScheme)
    }

    return () => {
      systemTheme.removeEventListener("change", handleSystemThemeChange)
    }
  }, [theme])

  const value = {
    theme,
    setTheme,
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = React.useContext(ThemeContext)

  if (context === undefined)
    throw new Error("useTheme must be used within a ThemeProvider")

  return context
}
