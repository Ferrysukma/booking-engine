const DEFAULTS = {
  headerFooterColor: '#804D3C',
  headerFooterTextColor: '#FFFFFF',
  buttonBackgroundColor: '#804D3C',
  buttonTextColor: '#FFFFFF',
  textColor: '#804D3C',
  actionPackageTextColor: '#804D3C',
} as const

type ThemeKey = keyof typeof DEFAULTS
const SAFE_COLOR = /^(#[\da-f]{3,8}|(?:rgb|hsl)a?\([\d\s.,%/]+\))$/i

export const useBookingTheme = () => {
  const { hotel } = useHotel()

  const theme = computed(() => {
    const raw = (hotel.value?.bookingTheme ?? {}) as Partial<Record<ThemeKey, string | null>>
    const pick = (key: ThemeKey) => {
      const v = raw[key]
      return v && SAFE_COLOR.test(v) ? v : DEFAULTS[key]
    }
    return {
      headerFooterColor: pick('headerFooterColor'),
      headerFooterTextColor: pick('headerFooterTextColor'),
      buttonBackgroundColor: pick('buttonBackgroundColor'),
      buttonTextColor: pick('buttonTextColor'),
      textColor: pick('textColor'),
      actionPackageTextColor: pick('actionPackageTextColor'),
    }
  })

  useHead({
    htmlAttrs: {
      style: () => {
        const t = theme.value
        return [
          `--hf-bg:${t.headerFooterColor}`,
          `--hf-text:${t.headerFooterTextColor}`,
          `--btn-bg:${t.buttonBackgroundColor}`,
          `--btn-text:${t.buttonTextColor}`,
          `--text-primary:${t.textColor}`,
          `--text-secondary:${t.actionPackageTextColor}`,
        ].join(';')
      },
    },
  })

  return theme
}