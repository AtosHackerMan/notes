# Posts App

A React Native app built with Expo that lists posts from [JSONPlaceholder](https://jsonplaceholder.typicode.com), shows each post's comments, and lets you search, filter by author, save favorites and write comments.

It runs as a native development build, not inside Expo Go.

## Features

- Posts list with title, body, author and comment count.
- Post detail screen with the post's comments.
- Search across titles and bodies. It ignores case and accents, so "cafe" matches "Café".
- Filter by author from a dropdown sheet, combined with the search and the favorites filter.
- Favorites saved on the device, plus a filter that shows only favorites. The filter appears once there is at least one favorite.
- Write comments on a post. They show while sending, stay after a refresh and count toward the post's total.
- Pull to refresh on both screens.
- Loading skeletons, error states with retry, and empty states.
- Light and dark mode that follow the system setting, built from design tokens.
- Accessibility: labelled controls, selected and disabled states, 44 pt touch targets, Dynamic Type limits, and Reduce Motion support.

## Tech stack

| Concern      | Choice                                                                             |
| ------------ | ---------------------------------------------------------------------------------- |
| Framework    | Expo SDK 58 (managed workflow, Continuous Native Generation) and `expo-dev-client` |
| Navigation   | Expo Router (file-based, typed routes)                                             |
| HTTP         | Axios                                                                              |
| Server state | TanStack Query v5 with `@lukemorales/query-key-factory`                            |
| Client state | Zustand with `persist` on AsyncStorage                                             |
| Language     | TypeScript in strict mode with `noUncheckedIndexedAccess`                          |
| Tests        | Jest (`jest-expo`) and React Native Testing Library 14                             |
| Quality      | ESLint, Prettier, and GitHub Actions CI                                            |

There is no Redux and no GraphQL.

## Getting started

### Requirements

- Node 22 LTS.
- **iOS:** Xcode 26 or later. Expo SDK 58 is built with Swift 6.2, so Xcode 16 fails with `Swift tools version 6.2.0`.
- **Android:** Android Studio with an emulator or a device with USB debugging.

### Install

```bash
npm install
cp .env.example .env
```

`.env` holds a single variable, `EXPO_PUBLIC_API_URL`. The app fails at startup with a clear message if it is missing.

### Run

The `ios/` and `android/` folders are not in the repo. Expo generates them from `app.config.ts` the first time you build, using `expo prebuild`.

```bash
npm run ios       # builds and opens the iOS simulator
npm run android   # builds and opens the Android emulator or connected device
```

After the first build you only need the bundler:

```bash
npm start
```

The app also runs on the web for a quick look:

```bash
npx expo start --web
```

### Install on a real device without Expo Go

`eas.json` defines three build profiles:

| Profile       | Output                                               |
| ------------- | ---------------------------------------------------- |
| `development` | Development client for local debugging               |
| `preview`     | Installable Android APK, shared through a link or QR |
| `production`  | Store build with an auto-incremented build number    |

To get an APK you can install on any Android phone:

```bash
npx eas-cli build --platform android --profile preview
```

EAS builds in the cloud, so this does not need Xcode or Android Studio. iOS builds also need an Apple Developer account to sign the app.

### Scripts

| Script              | What it does                  |
| ------------------- | ----------------------------- |
| `npm start`         | Starts the dev-client bundler |
| `npm run ios`       | Native iOS build and run      |
| `npm run android`   | Native Android build and run  |
| `npm test`          | Runs the test suite           |
| `npm run lint`      | ESLint                        |
| `npm run typecheck` | `tsc --noEmit`                |
| `npm run format`    | Prettier                      |

## Architecture

```
app/                      Routes only (Expo Router). Each file is a thin wrapper around a screen.
  _layout.tsx             Providers: QueryClient, navigation theme, fonts and splash screen
  index.tsx               /            → PostsListScreen
  posts/[id].tsx          /posts/:id   → validates the id, then PostDetailScreen

src/
  api/
    client/               Axios instance and one class per resource (api.posts, api.comments, api.users)
    queries/              Query keys and query functions (query-key-factory)
    hooks/                usePosts, usePost, usePostComments, useCommentCounts, useUsersById, useAddComment
  screens/                One folder per screen: screen, private components and pure logic
    posts-list/
    post-detail/
  components/
    ui/                   Design-system primitives: AppText, Button, Chip, SearchBar, SelectSheet, Skeleton…
    favorite-button.tsx   Shared feature component connected to the favorites store
  stores/                 Zustand stores (favorites, comments sent from this device)
  theme/                  Tokens (colors, spacing, radii, typography, shadows, sizes) and hooks
  hooks/                  Generic hooks (debounce, pull to refresh, app-state focus)
  lib/                    Configured third-party instances (QueryClient, persist storage)
  constants/              API endpoints, timeouts, cache times and storage keys
  types/                  Domain types (Post, Comment, User) and API types
  utils/                  Pure helpers (errors, text, countBy)
  env.ts                  Validated environment variables

test/                     Jest setup, typed mocks, fixtures and render helpers
```

Data moves in one direction:

```
Screen → data hook (api/hooks) → query definition (api/queries) → API client (api/client) → Axios
```

- **Screens never call Axios or build query keys.** They use a hook such as `usePosts()`.
- **The API client never leaks Axios errors.** An interceptor turns every failure into an `ApiError` with a `kind` (`network`, `timeout`, `http`, `cancelled` or `unknown`), an optional `status`, and a message the user can read. TanStack Query's `Register` types every query error as `ApiError`, so a screen can check `error.status === 404` without casting.
- **Routes stay thin.** `app/` handles routing only. The screen code in `src/screens` doesn't depend on the router file layout and can be tested without it.
- **Feature code is colocated.** Components and logic used by a single screen live in that screen's folder. Code moves to `components/` or `utils/` only when a second screen needs it, as `FavoriteButton` and `usePullToRefresh` did.

## Decisions and trade-offs

### Comment counts in one request instead of N+1

The list shows a comment count for every post, and the API has no count endpoint. Calling `/comments?postId=X` for each of the 100 posts would mean 100 requests. Instead, the app fetches `/comments` once (500 small objects) and builds a `postId → count` map with a module-level `select`. The map is only recalculated when the data changes, and each row reads its own count.

The cost is a bigger download up front. On a real API with thousands of comments the right fix is a count field on the post or a count endpoint, and the hook's interface would stay the same.

### Search runs on the client

JSONPlaceholder has no full-text search and the whole list is 100 posts, so filtering in memory is instant and works offline. The input is debounced by 250 ms. `filterPosts` is a pure function, so it is unit tested without rendering anything. With a large or paginated dataset, search would move to the server and the query string would become part of the query key.

### The detail screen renders instantly from the cache

`usePost` and `usePostComments` use the list's cached post and comments as `placeholderData`. Opening a post therefore shows its content right away while the real requests refresh it in the background. A deep link with an empty cache falls back to skeletons.

### Filtering by author

`/users` returns the 10 authors, and a module-level `select` turns the list into a `userId → user` map so each card looks up its author in O(1).

- The filter is a single button that opens `SelectSheet`, a generic bottom sheet in `components/ui`. A dropdown keeps the toolbar to one row however many authors there are, while chips for 10 names would need horizontal scrolling.
- `SelectSheet` is typed by its option value, marks the selected option with a checkmark, and has its own loading and empty states. Selecting "All authors" clears the filter.
- The author is one more field in `filterPosts`, so every combination of search, favorites and author is covered by unit tests.
- If `/users` fails, the author names are hidden, the sheet shows its empty state, and the posts still work.
- The favorites chip only appears when there is at least one favorite. If the last favorite is removed while the filter is on, the filter turns off so the list never gets stuck empty with no way back.

### Writing comments against an API that doesn't store them

JSONPlaceholder accepts `POST /comments` and answers `201`, but it doesn't save anything: the next `GET` returns the original comments. Adding the new comment only to the TanStack Query cache would make it disappear on the next refetch, which would look like a bug.

So the app separates the two kinds of state:

- **Server state** stays in TanStack Query: the comments the API returns.
- **Client state** goes in a persisted Zustand store: the comments sent from this device, saved once the `POST` succeeds. Each one gets a negative id so it can never clash with a server id, since the API answers `id: 501` every time.
- The detail screen merges both lists. While a request is in flight, it shows the comment as "Sending…" from the mutation's `variables`, without writing to any cache. On failure, the text goes back into the input and the error is shown. Mutations are never retried automatically.
- Comment counts on the list add the device comments, so both screens agree.

With a real API, the store would go away and the mutation would invalidate `comments.byPost(postId)` and `comments.list` in `onSuccess`.

### Retry policy

The query client retries network errors, timeouts and 5xx responses up to twice. It never retries 4xx errors or cancelled requests, because those will not succeed on a retry. `staleTime` is 5 minutes and `gcTime` is 30 minutes. `AppState` is connected to TanStack's `focusManager`, so stale data refetches when the app returns to the foreground.

### Favorites store

- Favorites are stored as `Record<PostId, true>` rather than a `Set`. It serializes to JSON without conversion and lookups are O(1).
- Each card subscribes to its own id with `useIsFavorite(id)`, so toggling one heart re-renders only that card.
- The store is persisted to AsyncStorage with a version number for future migrations. `partialize` keeps actions out of storage.

**Known trade-off:** AsyncStorage is asynchronous, so on a cold start there are a few milliseconds where favorites are empty before they load. In this app that only means the hearts appear a moment later. If it mattered, the fixes would be to wait for `persist.hasHydrated()` before rendering, or to switch the storage to MMKV, which reads synchronously. The backend is wrapped in `src/lib/storage.ts`, so switching is a one-line change.

### Design tokens

- `src/theme` defines semantic color tokens for light and dark mode, plus spacing, radii, typography, shadows, icon sizes and opacity.
- Components read only tokens through `useTheme()` and `useStyles(createStyles)`. They never use raw colors or one-off spacing values.
- Android ignores `fontWeight` for custom fonts, so each Inter weight is loaded as its own font family and typography variants select the family.

### Accessibility

- Every interactive element has a role and an accessible name. Icon-only buttons are required by type to have an `accessibilityLabel`.
- Selected and disabled states are exposed through `accessibilityState`.
- Touch targets are at least 44 pt.
- Text scaling is capped at 1.6× so layouts don't break.
- The skeleton's pulse animation stops when Reduce Motion is on.
- The favorite button is a sibling of the card's pressable area, not a child. Nested buttons are invalid on the web and VoiceOver can't reach them on iOS.

### Native folders are generated

Committing `ios/` and `android/` would mean maintaining native code by hand on every SDK upgrade. With Continuous Native Generation, `app.config.ts` is the single source of truth and the native projects are rebuilt from it.

## Testing

```bash
npm test
npm test -- --coverage
```

There are 66 tests next to the code they cover (`*.test.ts(x)`):

- **Pure logic:**
  - `filterPosts` with every combination of search, favorites and author
  - `countBy` and the text helpers
  - `toApiError`, covering every error kind
  - the retry policy
  - route id parsing
- **State:** the favorites store and the device comments store (grouping, unique local ids and which fields are persisted). The debounce hook is tested with fake timers.
- **Components and screens:** rendered with a real `QueryClient`, a typed mock of the API client and a mocked router. They cover:
  - loading, error with retry, empty and 404 states
  - search, the favorites filter and the author dropdown
  - `SelectSheet`: selection, loading and empty states, closing
  - navigation to the detail screen
  - the cache-first render of the detail screen
  - a single comments request for all the counts
  - writing a comment: disabled send button, the request payload, the new count, keeping the comment after a refetch, and restoring the text when sending fails

Tests query by role, label and visible text, the way a user or a screen reader finds elements, rather than by test IDs.

CI (`.github/workflows/ci.yml`) runs lint, Prettier, typecheck and tests with coverage on every push to `main` and on every pull request.

## What I would add next

- **Offline cache:** `@tanstack/query-async-storage-persister`, so the last data loaded shows when the app opens offline.
- **Pagination:** `useInfiniteQuery` with `_page` and `_limit` once the dataset grows past what fits in one response.
- **End-to-end tests:** Maestro flows for the main journeys.
- **Error monitoring:** Sentry, reporting `ApiError` with its kind and status.
- **Localization:** move the user-facing strings out of the components into i18n resources.
