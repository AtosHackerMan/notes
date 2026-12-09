import { useMemo } from "react"

import type { Theme } from "./themes"
import { useTheme } from "./use-theme"

export function useStyles<T>(factory: (theme: Theme) => T): T {
  const theme = useTheme()
  return useMemo(() => factory(theme), [factory, theme])
}
