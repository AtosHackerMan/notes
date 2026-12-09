import { render, screen, userEvent } from "@testing-library/react-native"

import { SelectSheet } from "./select-sheet"

const options = [
  { value: null, label: "All authors" },
  { value: 1, label: "Leanne Graham" },
  { value: 2, label: "Ervin Howell" },
]

const baseProps = {
  visible: true,
  title: "Filter by author",
  options,
  selectedValue: null,
  onSelect: jest.fn(),
  onClose: jest.fn(),
}

describe("SelectSheet", () => {
  it("lists the options and marks the selected one", async () => {
    await render(<SelectSheet<number | null> {...baseProps} selectedValue={2} />)

    expect(screen.getByRole("header", { name: "Filter by author" })).toBeOnTheScreen()
    expect(screen.getByRole("button", { name: "Ervin Howell" })).toBeSelected()
    expect(screen.getByRole("button", { name: "Leanne Graham" })).not.toBeSelected()
  })

  it("returns the value of the pressed option", async () => {
    const onSelect = jest.fn()
    const user = userEvent.setup()
    await render(<SelectSheet<number | null> {...baseProps} onSelect={onSelect} />)

    await user.press(screen.getByRole("button", { name: "Leanne Graham" }))

    expect(onSelect).toHaveBeenCalledWith(1)
  })

  it("shows a loading state instead of the options", async () => {
    await render(<SelectSheet<number | null> {...baseProps} isLoading />)

    expect(screen.getByLabelText("Loading options")).toBeOnTheScreen()
    expect(screen.queryByText("Leanne Graham")).not.toBeOnTheScreen()
  })

  it("shows the empty message when there are no options", async () => {
    await render(
      <SelectSheet<number | null> {...baseProps} options={[]} emptyMessage="No authors to show." />
    )

    expect(screen.getByText("No authors to show.")).toBeOnTheScreen()
  })

  it("closes from the close button", async () => {
    const onClose = jest.fn()
    const user = userEvent.setup()
    await render(<SelectSheet<number | null> {...baseProps} onClose={onClose} />)

    await user.press(screen.getAllByRole("button", { name: "Close" })[0]!)

    expect(onClose).toHaveBeenCalled()
  })

  it("renders nothing while hidden", async () => {
    await render(<SelectSheet<number | null> {...baseProps} visible={false} />)

    expect(screen.queryByText("Filter by author")).not.toBeOnTheScreen()
  })
})
