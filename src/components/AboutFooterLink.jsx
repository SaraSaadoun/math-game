import { useState } from 'react'
import { Modal } from './Modal'
import { AboutMrHamza } from './AboutMrHamza'
import mrHamzaPhoto from '../assets/mr-hamza.webp'
import './AboutFooterLink.css'

export function AboutFooterLink() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" className="about-footer-link pill-card" onClick={() => setOpen(true)}>
        <img className="about-footer-link-photo" src={mrHamzaPhoto} alt="" aria-hidden="true" />
        About Mr Hamza
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="About Mr Hamza">
        <AboutMrHamza />
      </Modal>
    </>
  )
}
