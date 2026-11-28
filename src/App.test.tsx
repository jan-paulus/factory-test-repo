import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from './App'

describe('App counter button', () => {
  it('starts at zero', () => {
    render(<App />)
    expect(screen.getByRole('button', { name: 'Count is 0' })).toBeInTheDocument()
  })

  it('increments on each click', async () => {
    const user = userEvent.setup()
    render(<App />)
    const button = screen.getByRole('button', { name: /count is/i })
    await user.click(button)
    expect(button).toHaveTextContent('Count is 1')
    await user.click(button)
    await user.click(button)
    expect(button).toHaveTextContent('Count is 3')
  })
})
