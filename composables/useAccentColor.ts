// composables/useAccentColor.ts
// Manages the portfolio accent/primary color with localStorage persistence

export interface AccentTheme {
  id: string
  name: string
  primary: string   // --color-primary
  secondary: string // --color-secondary
  accent: string    // --color-accent (green pulse dots etc.)
  gridLine: string  // --grid-line
  codeColor: string // --code-color
  borderHover: string
}

export const ACCENT_THEMES: AccentTheme[] = [
  {
    id: 'cyan',
    name: 'Cyber Cyan',
    primary: '#00E5FF',
    secondary: '#6366F1',
    accent: '#22C55E',
    gridLine: 'rgba(0, 229, 255, 0.08)',
    codeColor: 'rgba(0, 229, 255, 0.12)',
    borderHover: 'rgba(0, 229, 255, 0.4)',
  },
  {
    id: 'violet',
    name: 'Deep Violet',
    primary: '#A78BFA',
    secondary: '#EC4899',
    accent: '#34D399',
    gridLine: 'rgba(167, 139, 250, 0.08)',
    codeColor: 'rgba(167, 139, 250, 0.12)',
    borderHover: 'rgba(167, 139, 250, 0.4)',
  },
  {
    id: 'rose',
    name: 'Neon Rose',
    primary: '#F43F5E',
    secondary: '#FB923C',
    accent: '#34D399',
    gridLine: 'rgba(244, 63, 94, 0.08)',
    codeColor: 'rgba(244, 63, 94, 0.12)',
    borderHover: 'rgba(244, 63, 94, 0.4)',
  },
  {
    id: 'emerald',
    name: 'Matrix Green',
    primary: '#10B981',
    secondary: '#06B6D4',
    accent: '#FBBF24',
    gridLine: 'rgba(16, 185, 129, 0.08)',
    codeColor: 'rgba(16, 185, 129, 0.12)',
    borderHover: 'rgba(16, 185, 129, 0.4)',
  },
  {
    id: 'amber',
    name: 'Solar Amber',
    primary: '#F59E0B',
    secondary: '#EF4444',
    accent: '#34D399',
    gridLine: 'rgba(245, 158, 11, 0.08)',
    codeColor: 'rgba(245, 158, 11, 0.12)',
    borderHover: 'rgba(245, 158, 11, 0.4)',
  },
  {
    id: 'magenta',
    name: 'Magenta Storm',
    primary: '#E879F9',
    secondary: '#7C3AED',
    accent: '#34D399',
    gridLine: 'rgba(232, 121, 249, 0.08)',
    codeColor: 'rgba(232, 121, 249, 0.12)',
    borderHover: 'rgba(232, 121, 249, 0.4)',
  },
  {
    id: 'orange',
    name: 'Blood Orange',
    primary: '#F97316',
    secondary: '#DC2626',
    accent: '#FACC15',
    gridLine: 'rgba(249, 115, 22, 0.08)',
    codeColor: 'rgba(249, 115, 22, 0.12)',
    borderHover: 'rgba(249, 115, 22, 0.4)',
  },
  {
    id: 'cobalt',
    name: 'Cobalt Blueprint',
    primary: '#3B82F6',
    secondary: '#8B5CF6',
    accent: '#22D3EE',
    gridLine: 'rgba(59, 130, 246, 0.08)',
    codeColor: 'rgba(59, 130, 246, 0.12)',
    borderHover: 'rgba(59, 130, 246, 0.4)',
  },
  {
    id: 'lime',
    name: 'Toxic Lime',
    primary: '#A3E635',
    secondary: '#14B8A6',
    accent: '#FBBF24',
    gridLine: 'rgba(163, 230, 53, 0.08)',
    codeColor: 'rgba(163, 230, 53, 0.12)',
    borderHover: 'rgba(163, 230, 53, 0.4)',
  },
]

const STORAGE_KEY = 'portfolio-accent-theme'

export const useAccentColor = () => {
  const activeThemeId = useState<string>('accentThemeId', () => 'cyan')

  const applyTheme = (theme: AccentTheme) => {
    if (!import.meta.client) return
    const root = document.documentElement
    root.style.setProperty('--color-primary', theme.primary)
    root.style.setProperty('--color-secondary', theme.secondary)
    root.style.setProperty('--color-accent', theme.accent)
    root.style.setProperty('--grid-line', theme.gridLine)
    root.style.setProperty('--code-color', theme.codeColor)
    root.style.setProperty('--color-border-hover', theme.borderHover)
    activeThemeId.value = theme.id
    localStorage.setItem(STORAGE_KEY, theme.id)
  }

  const initTheme = () => {
    if (!import.meta.client) return
    const savedId = localStorage.getItem(STORAGE_KEY) ?? 'cyan'
    const theme = ACCENT_THEMES.find(t => t.id === savedId) ?? ACCENT_THEMES[0]
    activeThemeId.value = theme.id
    applyTheme(theme)
  }

  return { activeThemeId, applyTheme, initTheme, themes: ACCENT_THEMES }
}
