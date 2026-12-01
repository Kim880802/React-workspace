import './SectionLink.css'

// Adapted from Uiverse.io by Shubh0408.
export default function SectionLink({ href, label }) {
  return (
    <a className="section-link" href={href} aria-label={label}>
      <span className="section-link-arrow" aria-hidden="true" />
    </a>
  )
}
