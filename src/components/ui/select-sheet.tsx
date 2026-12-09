import { FlatList, Modal, Pressable, StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { MIN_TOUCH_TARGET, type Theme, useStyles, useTheme } from "@/theme"

import { AppText } from "./app-text"
import { Icon } from "./icon"
import { IconButton } from "./icon-button"
import { Skeleton } from "./skeleton"

export type SelectOption<T> = {
  value: T
  label: string
}

type SelectSheetProps<T> = {
  visible: boolean
  title: string
  options: readonly SelectOption<T>[]
  selectedValue: T
  onSelect: (value: T) => void
  onClose: () => void
  isLoading?: boolean
  emptyMessage?: string
}

const LOADING_ROWS = 5

export function SelectSheet<T extends string | number | null>({
  visible,
  title,
  options,
  selectedValue,
  onSelect,
  onClose,
  isLoading = false,
  emptyMessage = "Nothing to choose from yet.",
}: SelectSheetProps<T>) {
  const theme = useTheme()
  const styles = useStyles(createStyles)
  const insets = useSafeAreaInsets()

  const renderBody = () => {
    if (isLoading) {
      return (
        <View style={styles.state} accessibilityLabel="Loading options" accessible>
          {Array.from({ length: LOADING_ROWS }, (_, index) => (
            <Skeleton key={index} height={20} width={index % 2 ? "55%" : "70%"} />
          ))}
        </View>
      )
    }

    if (options.length === 0) {
      return (
        <View style={[styles.state, styles.empty]}>
          <Icon name="file-tray-outline" size={theme.iconSizes.lg} color={theme.colors.textMuted} />
          <AppText color="textSecondary">{emptyMessage}</AppText>
        </View>
      )
    }

    return (
      <FlatList
        data={options}
        style={styles.list}
        keyExtractor={(option) => String(option.value)}
        renderItem={({ item }) => {
          const selected = item.value === selectedValue
          return (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={item.label}
              accessibilityState={{ selected }}
              onPress={() => onSelect(item.value)}
              style={({ pressed }) => [styles.option, pressed && styles.pressed]}
            >
              <AppText
                variant={selected ? "bodyStrong" : "body"}
                color={selected ? "primary" : "textPrimary"}
              >
                {item.label}
              </AppText>
              {selected && (
                <Icon name="checkmark" size={theme.iconSizes.md} color={theme.colors.primary} />
              )}
            </Pressable>
          )
        }}
      />
    )
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <Pressable style={StyleSheet.absoluteFill} accessibilityLabel="Close" onPress={onClose} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, theme.spacing.lg) }]}>
          <View style={styles.header}>
            <AppText variant="heading" accessibilityRole="header">
              {title}
            </AppText>
            <IconButton icon="close" accessibilityLabel="Close" onPress={onClose} />
          </View>
          {renderBody()}
        </View>
      </View>
    </Modal>
  )
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      justifyContent: "flex-end",
      backgroundColor: theme.colors.overlay,
    },
    sheet: {
      maxHeight: "70%",
      overflow: "hidden",
      borderTopLeftRadius: theme.radii.xl,
      borderTopRightRadius: theme.radii.xl,
      backgroundColor: theme.colors.surface,
      ...theme.shadows.md,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingLeft: theme.spacing.xl,
      paddingRight: theme.spacing.md,
      paddingTop: theme.spacing.md,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.border,
    },
    option: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      minHeight: MIN_TOUCH_TARGET + theme.spacing.sm,
      paddingHorizontal: theme.spacing.xl,
    },
    list: { flexGrow: 0, flexShrink: 1 },
    pressed: { backgroundColor: theme.colors.background },
    state: { gap: theme.spacing.lg, padding: theme.spacing.xl },
    empty: { alignItems: "center" },
  })
