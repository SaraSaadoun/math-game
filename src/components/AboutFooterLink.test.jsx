import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AboutFooterLink } from './AboutFooterLink'

describe('AboutFooterLink', () => {
  it('renders a quiet hint pointing to the header menu, not a modal trigger', () => {
    render(<AboutFooterLink />)

    expect(screen.getByText(/Need Mr Hamza\?/)).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
