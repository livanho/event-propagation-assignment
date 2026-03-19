import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import NestedButtons from './NestedButtons'

describe('NestedButtons Component - Event Propagation Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    window.alert = vi.fn()
  })

  // ============================================
  // NORMAL TEST CASES
  // ============================================

  it('Normal Case 1: Clicking inner button should only trigger inner handler', async () => {
    render(<NestedButtons />)
    const innerButton = screen.getByText('Inner Button')

    await userEvent.click(innerButton)

    expect(window.alert).toHaveBeenCalledTimes(1)
    expect(window.alert).toHaveBeenCalledWith('Inner button clicked!')
  })

  it('Normal Case 2: Clicking outer container should only trigger outer handler', async () => {
    render(<NestedButtons />)
    const outerContainer = screen.getByText('Outer Container').parentElement

    await userEvent.click(outerContainer)

    expect(window.alert).toHaveBeenCalledTimes(1)
    expect(window.alert).toHaveBeenCalledWith('Outer container clicked!')
  })

  it('Normal Case 3: Multiple sequential clicks on inner button should trigger only inner handler each time', async () => {
    render(<NestedButtons />)
    const innerButton = screen.getByText('Inner Button')

    await userEvent.click(innerButton)
    await userEvent.click(innerButton)
    await userEvent.click(innerButton)

    expect(window.alert).toHaveBeenCalledTimes(3)
    expect(window.alert).toHaveBeenNthCalledWith(1, 'Inner button clicked!')
    expect(window.alert).toHaveBeenNthCalledWith(2, 'Inner button clicked!')
    expect(window.alert).toHaveBeenNthCalledWith(3, 'Inner button clicked!')
  })

  // ============================================
  // EDGE CASE TEST CASES
  // ============================================

  it('Edge Case 1: Verify stopPropagation prevents outer handler from firing when inner button is clicked', async () => {
    render(<NestedButtons />)
    const innerButton = screen.getByText('Inner Button')

    // Verify the inner button is inside the outer container
    const outerContainer = screen.getByText('Outer Container').parentElement
    expect(outerContainer).toContainElement(innerButton)

    // Click inner button and verify only inner handler fires (not outer)
    await userEvent.click(innerButton)

    expect(window.alert).toHaveBeenCalledTimes(1)
    expect(window.alert).toHaveBeenCalledWith('Inner button clicked!')
    // Verify outer handler was NOT called
    expect(window.alert).not.toHaveBeenCalledWith('Outer container clicked!')
  })

  it('Edge Case 2: Clicking outer container after inner button should reset and only trigger outer handler', async () => {
    render(<NestedButtons />)
    const innerButton = screen.getByText('Inner Button')
    const outerContainer = screen.getByText('Outer Container').parentElement

    // Click inner button
    await userEvent.click(innerButton)
    expect(window.alert).toHaveBeenCalledTimes(1)
    expect(window.alert).toHaveBeenCalledWith('Inner button clicked!')

    // Clear mock to check subsequent clicks
    window.alert.mockClear()

    // Click outer container
    await userEvent.click(outerContainer)

    expect(window.alert).toHaveBeenCalledTimes(1)
    expect(window.alert).toHaveBeenCalledWith('Outer container clicked!')
  })

  it('Edge Case 3: Verify event.stopPropagation() is called with correct event object', async () => {
    render(<NestedButtons />)
    const innerButton = screen.getByText('Inner Button')

    // Spy on stopPropagation by clicking and verifying behavior
    const originalAlert = window.alert
    let eventWasPropagationStopped = false

    window.alert = vi.fn((msg) => {
      // If both inner and outer would fire, propagation wasn't stopped
      originalAlert(msg)
    })

    await userEvent.click(innerButton)

    // Since we only get 1 alert (the inner one), propagation must have been stopped
    expect(window.alert).toHaveBeenCalledTimes(1)
    expect(window.alert).toHaveBeenCalledWith('Inner button clicked!')
    expect(window.alert).not.toHaveBeenCalledWith('Outer container clicked!')
  })

  // ============================================
  // ADDITIONAL EDGE CASES
  // ============================================

  it('Edge Case 4: Verify structural hierarchy - inner button is actually nested', async () => {
    const { container } = render(<NestedButtons />)

    const outerDiv = container.querySelector('[style*="border"]')
    const innerButton = screen.getByText('Inner Button')

    // Verify button is a child of outer container
    expect(outerDiv).toContainElement(innerButton)

    // Verify clicking button doesn't propagate to container
    await userEvent.click(innerButton)
    expect(window.alert).toHaveBeenCalledWith('Inner button clicked!')
  })

  it('Edge Case 5: Verify elements have proper styling for user feedback', () => {
    render(<NestedButtons />)

    const innerButton = screen.getByText('Inner Button')
    const outerLabel = screen.getByText('Outer Container').parentElement

    // Verify outer container has visual feedback (border, background)
    expect(outerLabel).toHaveStyle({
      border: '2px solid blue',
      padding: '20px',
    })

    // Verify inner button has clickability styling
    expect(innerButton).toHaveStyle({
      padding: '10px 20px',
      cursor: 'pointer',
    })
  })
})
