import mrHamzaPhoto from '../assets/mr-hamza.webp'
import './AboutMrHamza.css'

const PHONE = '01002935649'
const WHATSAPP_URL = `https://wa.me/20${PHONE.replace(/^0/, '')}`

export function AboutMrHamza() {
  return (
    <div className="about-mr-hamza">
      <div className="about-photo-frame">
        <img className="about-photo" src={mrHamzaPhoto} alt="Mr Hamza" />
        <span className="about-photo-badge">⭐ Math Teacher</span>
      </div>
      <h2 className="about-title">About Mr Hamza</h2>
      <p className="about-bio">
        Mr Hamza is a math teacher who helps students build confidence with numbers through fun,
        focused practice. (Full bio coming soon!)
      </p>
      <a className="about-whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        💬 Chat on WhatsApp
      </a>
    </div>
  )
}
