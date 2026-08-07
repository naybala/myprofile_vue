// composables/useAccentColor.ts
// Manages the portfolio accent/primary color with single-color cohesive themes

export interface AccentTheme {
  id: string
  name: string
  primary: string   // --color-primary
  secondary: string // --color-secondary
  accent: string    // --color-accent
  gridLine: string  // --grid-line
  codeColor: string // --code-color
  borderHover: string
}

export const ACCENT_THEMES: AccentTheme[] = [
  {
    id: 'cyan',
    name: 'Cyber Cyan',
    primary: '#00E5FF',
    secondary: '#00B8D4',
    accent: '#00E5FF',
    gridLine: 'rgba(0, 229, 255, 0.08)',
    codeColor: 'rgba(0, 229, 255, 0.12)',
    borderHover: 'rgba(0, 229, 255, 0.4)',
  },
  {
    id: 'violet',
    name: 'Deep Violet',
    primary: '#A78BFA',
    secondary: '#8B5CF6',
    accent: '#A78BFA',
    gridLine: 'rgba(167, 139, 250, 0.08)',
    codeColor: 'rgba(167, 139, 250, 0.12)',
    borderHover: 'rgba(167, 139, 250, 0.4)',
  },
  {
    id: 'rose',
    name: 'Neon Rose',
    primary: '#F43F5E',
    secondary: '#E11D48',
    accent: '#F43F5E',
    gridLine: 'rgba(244, 63, 94, 0.08)',
    codeColor: 'rgba(244, 63, 94, 0.12)',
    borderHover: 'rgba(244, 63, 94, 0.4)',
  },
  {
    id: 'emerald',
    name: 'Matrix Green',
    primary: '#10B981',
    secondary: '#059669',
    accent: '#10B981',
    gridLine: 'rgba(16, 185, 129, 0.08)',
    codeColor: 'rgba(16, 185, 129, 0.12)',
    borderHover: 'rgba(16, 185, 129, 0.4)',
  },
  {
    id: 'amber',
    name: 'Solar Amber',
    primary: '#F59E0B',
    secondary: '#D97706',
    accent: '#F59E0B',
    gridLine: 'rgba(245, 158, 11, 0.08)',
    codeColor: 'rgba(245, 158, 11, 0.12)',
    borderHover: 'rgba(245, 158, 11, 0.4)',
  },
  {
    id: 'magenta',
    name: 'Magenta Storm',
    primary: '#E879F9',
    secondary: '#C084FC',
    accent: '#E879F9',
    gridLine: 'rgba(232, 121, 249, 0.08)',
    codeColor: 'rgba(232, 121, 249, 0.12)',
    borderHover: 'rgba(232, 121, 249, 0.4)',
  },
  {
    id: 'orange',
    name: 'Blood Orange',
    primary: '#F97316',
    secondary: '#EA580C',
    accent: '#F97316',
    gridLine: 'rgba(249, 115, 22, 0.08)',
    codeColor: 'rgba(249, 115, 22, 0.12)',
    borderHover: 'rgba(249, 115, 22, 0.4)',
  },
  {
    id: 'cobalt',
    name: 'Cobalt Blue',
    primary: '#3B82F6',
    secondary: '#2563EB',
    accent: '#3B82F6',
    gridLine: 'rgba(59, 130, 246, 0.08)',
    codeColor: 'rgba(59, 130, 246, 0.12)',
    borderHover: 'rgba(59, 130, 246, 0.4)',
  },
  {
    id: 'lime',
    name: 'Toxic Lime',
    primary: '#A3E635',
    secondary: '#65A30D',
    accent: '#A3E635',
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
