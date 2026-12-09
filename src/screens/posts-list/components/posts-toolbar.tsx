import { useMemo, useState } from "react"
import { StyleSheet, View } from "react-native"

import type { UsersById } from "@/api/hooks"
import { Chip, SearchBar, type SelectOption, SelectSheet } from "@/components/ui"
import { type Theme, useStyles } from "@/theme"
import type { UserId } from "@/types/user"

type PostsToolbarProps = {
  query: string
  onQueryChange: (query: string) => void
  onlyFavorites: boolean
  onToggleFavorites: () => void
  favoritesCount: number
  authors: UsersById | undefined
  isLoadingAuthors: boolean
  authorId: UserId | null
  onAuthorChange: (authorId: UserId | null) => void
}

export function PostsToolbar({
  query,
  onQueryChange,
  onlyFavorites,
  onToggleFavorites,
  favoritesCount,
  authors,
  isLoadingAuthors,
  authorId,
  onAuthorChange,
}: PostsToolbarProps) {
  const styles = useStyles(createStyles)
  const [isAuthorSheetOpen, setIsAuthorSheetOpen] = useState(false)

  const authorOptions = useMemo<SelectOption<UserId | null>[]>(() => {
    const list = Object.values(authors ?? {})
    if (list.length === 0) return []
    return [
      { value: null, label: "All authors" },
      ...list
        .map((author) => ({ value: author.id, label: author.name }))
        .sort((a, b) => a.label.localeCompare(b.label)),
    ]
  }, [authors])

  const selectedAuthorName = authorId === null ? undefined : authors?.[authorId]?.name

  return (
    <View style={styles.container}>
      <SearchBar
        value={query}
        onChangeText={onQueryChange}
        placeholder="Search posts by title or text"
      />
      <View style={styles.filters}>
        <Chip
          label={selectedAuthorName ?? "All authors"}
          icon="person-outline"
          trailingIcon="chevron-down"
          selected={selectedAuthorName !== undefined}
          accessibilityLabel={`Filter by author, ${selectedAuthorName ?? "all authors"}`}
          accessibilityHint="Opens the list of authors"
          onPress={() => setIsAuthorSheetOpen(true)}
        />
        {favoritesCount > 0 && (
          <Chip
            label={`Favorites · ${favoritesCount}`}
            icon={onlyFavorites ? "heart" : "heart-outline"}
            selected={onlyFavorites}
            onPress={onToggleFavorites}
          />
        )}
      </View>
      <SelectSheet
        visible={isAuthorSheetOpen}
        title="Filter by author"
        options={authorOptions}
        selectedValue={authorId}
        isLoading={isLoadingAuthors}
        emptyMessage="No authors to show right now."
        onSelect={(value) => {
          onAuthorChange(value)
          setIsAuthorSheetOpen(false)
        }}
        onClose={() => setIsAuthorSheetOpen(false)}
      />
    </View>
  )
}

const createStyles = (theme: Theme) =>
  StyleSheet.create({
    container: {
      gap: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.sm,
    },
    filters: { flexDirection: "row", flexWrap: "wrap", gap: theme.spacing.sm },
  })
