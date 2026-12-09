import mockAsyncStorage from "@react-native-async-storage/async-storage/jest/async-storage-mock"
import { configure } from "@testing-library/react-native"

import { useDeviceCommentsStore } from "@/stores/device-comments-store"
import { useFavoritesStore } from "@/stores/favorites-store"

import { mockApi, mockRouter } from "./mocks"

jest.mock("@react-native-async-storage/async-storage", () => mockAsyncStorage)

jest.mock("@/api/client", () => ({ api: mockApi }))

jest.mock(
  "react-native-safe-area-context",
  () => jest.requireActual("react-native-safe-area-context/jest/mock").default
)

jest.mock("expo-router/react-navigation", () => ({
  ...jest.requireActual("expo-router/react-navigation"),
  useHeaderHeight: () => 0,
}))

jest.mock("expo-router", () => ({
  ...jest.requireActual("expo-router"),
  useRouter: () => mockRouter,
  Stack: { Screen: () => null },
}))

beforeEach(() => {
  jest.clearAllMocks()
  useFavoritesStore.setState({ ids: {} })
  useDeviceCommentsStore.setState({ byPost: {}, nextId: -1 })
})

configure({ asyncUtilTimeout: 5000 })
