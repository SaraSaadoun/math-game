import './AboutFooterLink.css'

/**
 * A quiet hint, not a button — About Mr Hamza itself lives in the header's
 * ☰ menu (see AppHeader) so it isn't duplicated as a modal trigger on every
 * screen.
 */
export function AboutFooterLink() {
  return (
    <p className="about-footer-link">
      Need Mr Hamza? Find "About Mr Hamza" in the ☰ menu.
    </p>
  )
}
