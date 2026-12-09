import { useState } from "react"
import { StyleSheet, TextInput, type TextInputProps, View } from "react-native"

import { MIN_TOUCH_TARGET, type Theme, useStyles, useTheme } from "@/theme"

import { Icon } from "./icon"
import { IconButton } from "./icon-button"

type SearchBarProps = Omit<TextInputProps, "value" | "onChangeText" | "style"> & {
  value: string
  onChangeText: (text: string) => void
}

export function SearchBar({ value, onChangeText, onFocus, onBlur, ...props }: SearchBarProps) {
  const theme = useTheme()
  const styles = useStyles(createStyles)
  const [isFocused, setIsFocused] = useState(false)

  return (
    <View style={[styles.container, isFocused && styles.focused]}>
      <Icon name="search" size={theme.iconSizes.md} color={theme.colors.textMuted} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={(event) => {
          setIsFocused(true)
          onFocus?.(event)
        }}
        onBlur={(event) => {
          setIsFocused(false)
          onBlur?.(event)
        }}
        placeholderTextColor={theme.colors.textMuted}
        selectionColor={theme.colors.primary}
        autoCapitalize="none"
        autoCorrect={false}
        clearButtonMode="never"
        returnKeyType="search"
        accessibilityRole="search"
        style={styles.input}
        {...props}
      />
      {value.length > 0 && (
        <IconButton
          icon="close-circle"
          color="textMuted"
          accessibilityLabel="Clear search"
          onPress={() => onChangeText("")}
        />
      )}
    </View>
  )
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.sm,
      minHeight: MIN_TOUCH_TARGET,
      paddingLeft: theme.spacing.md,
      borderRadius: theme.radii.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    focused: { borderColor: theme.colors.primary },
    input: {
      ...theme.typography.body,
      flex: 1,
      paddingVertical: theme.spacing.sm,
      color: theme.colors.textPrimary,
    },
  })
