import { useEffect, useState } from "react"
import { AccessibilityInfo, Animated, type DimensionValue, StyleSheet } from "react-native"

import { type Theme, useStyles } from "@/theme"

const PULSE_DURATION_MS = 800
const MIN_OPACITY = 0.4

type SkeletonProps = {
  width?: DimensionValue
  height: number
}

export function Skeleton({ width = "100%", height }: SkeletonProps) {
  const styles = useStyles(createStyles)
  const [pulse] = useState(() => new Animated.Value(1))

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: MIN_OPACITY,
          duration: PULSE_DURATION_MS,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, { toValue: 1, duration: PULSE_DURATION_MS, useNativeDriver: true }),
      ])
    )

    let cancelled = false
    AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      if (!cancelled && !reduceMotion) animation.start()
    })

    return () => {
      cancelled = true
      animation.stop()
    }
  }, [pulse])

  return <Animated.View style={[styles.block, { width, height, opacity: pulse }]} />
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    block: {
      borderRadius: theme.radii.sm,
      backgroundColor: theme.colors.border,
    },
  })
