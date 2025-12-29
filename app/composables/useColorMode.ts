export type ColorMode = 'light' | 'dark' | 'system'

const COLOR_MODE_KEY = 'color-mode'

// Shared state across components
const colorMode = ref<ColorMode>('system')
type ResolvedColorMode = 'light' | 'dark'
const resolvedColorMode = ref<ResolvedColorMode>(localStorage.getItem(COLOR_MODE_KEY) as ResolvedColorMode ?? "light")

export function useColorMode() {
  const isClient = import.meta.client

  // Get system preference
  const getSystemPreference = (): 'light' | 'dark' => {
    if (!isClient) return 'light'
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }

  // Resolve the actual color mode (handles 'system' preference)
  const resolveColorMode = (mode: ColorMode): 'light' | 'dark' => {
    if (mode === 'system') {
      return getSystemPreference()
    }
    return mode
  }

  // Apply the color mode to the document
  const applyColorMode = (mode: 'light' | 'dark') => {
    if (!isClient) return
    
    const root = document.documentElement
    if (mode === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }

  // Set color mode and persist to localStorage
  const setColorMode = (mode: ColorMode) => {
    colorMode.value = mode
    resolvedColorMode.value = resolveColorMode(mode)
    
    if (isClient) {
      localStorage.setItem(COLOR_MODE_KEY, mode)
      applyColorMode(resolvedColorMode.value)
    }
  }

  // Toggle between light and dark modes
  const toggleColorMode = () => {
    const newMode = resolvedColorMode.value === 'dark' ? 'light' : 'dark'
    setColorMode(newMode)
  }

  // Initialize color mode from localStorage or system preference
  const initColorMode = () => {
    if (!isClient) return

    const stored = localStorage.getItem(COLOR_MODE_KEY) as ColorMode | null
    const initialMode = stored || 'system'
    
    colorMode.value = initialMode
    resolvedColorMode.value = resolveColorMode(initialMode)
    applyColorMode(resolvedColorMode.value)

    // Listen for system preference changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', (e) => {
      if (colorMode.value === 'system') {
        resolvedColorMode.value = e.matches ? 'dark' : 'light'
        applyColorMode(resolvedColorMode.value)
      }
    })
  }

  onMounted(() => {
    initColorMode()
  })

  // Computed properties
  const isDark = computed(() => resolvedColorMode.value === 'dark')
  const isLight = computed(() => resolvedColorMode.value === 'light')

  return {
    colorMode: readonly(colorMode),
    resolvedColorMode: readonly(resolvedColorMode),
    isDark,
    isLight,
    setColorMode,
    toggleColorMode,
    initColorMode,
  }
}

