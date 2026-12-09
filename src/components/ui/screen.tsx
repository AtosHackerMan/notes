import { StyleSheet, View } from "react-native"
import type { ReactNode } from "react"

import { type Theme, useStyles } from "@/theme"

type ScreenProps = {
  children: ReactNode
}

export function Screen({ children }: ScreenProps) {
  const styles = useStyles(createStyles)
  return <View style={styles.container}>{children}</View>
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
  })
