import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AboutMrHamza } from './AboutMrHamza'

describe('AboutMrHamza', () => {
  it('links to the exact WhatsApp URL derived from the phone number', () => {
    render(<AboutMrHamza />)
    const link = screen.getByRole('link', { name: /whatsapp/i })
    expect(link).toHaveAttribute('href', 'https://wa.me/201002935649')
  })
})
