import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AboutFooterLink } from './AboutFooterLink'

describe('AboutFooterLink', () => {
  it('opens the About Mr Hamza modal and closes it again', async () => {
    const user = userEvent.setup()
    render(<AboutFooterLink />)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'About Mr Hamza' }))
    expect(screen.getByRole('dialog', { name: 'About Mr Hamza' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
