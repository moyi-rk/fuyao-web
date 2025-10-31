/*
 * Copyright (c) 2025. MoYi.
 * By MRK
 */

export const useGenerateTheme = () => {
  const dispath = useAppDispatch()
  const theme = useAppSelector((state) => state.system.theme)
  const originalTheme = useAppSelector((state) => state.system.originalTheme)
  useEffect(() => {
    if (theme !== originalTheme) {
      const colors = {
        primary: theme,
        ...generateColors(theme)
      }
      setColors(colors)
      dispath(setOriginalTheme(theme))
    }
  }, [originalTheme, theme])
}
