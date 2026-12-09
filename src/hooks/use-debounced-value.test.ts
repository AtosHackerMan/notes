import { act, renderHook } from "@testing-library/react-native"

import { useDebouncedValue } from "./use-debounced-value"

describe("useDebouncedValue", () => {
  beforeEach(() => jest.useFakeTimers())
  afterEach(() => jest.useRealTimers())

  it("updates only after the delay since the last change", async () => {
    const { result, rerender } = await renderHook(
      ({ value }: { value: string }) => useDebouncedValue(value, 250),
      { initialProps: { value: "a" } }
    )

    await rerender({ value: "ab" })
    await act(() => jest.advanceTimersByTime(200))
    await rerender({ value: "abc" })
    await act(() => jest.advanceTimersByTime(200))
    expect(result.current).toBe("a")

    await act(() => jest.advanceTimersByTime(50))
    expect(result.current).toBe("abc")
  })
})
