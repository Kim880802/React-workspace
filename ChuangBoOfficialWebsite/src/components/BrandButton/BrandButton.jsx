import './BrandButton.css'

export default function BrandButton({ children, href, type = 'button', className, decorative = false, style, ...props }) {
  const classNames = className ? 'brand-button ' + className : 'brand-button'

  if (decorative) {
    return <span className={classNames} style={style} aria-hidden="true">{children}</span>
  }

  if (href) {
    return <a {...props} className={classNames} style={style} href={href}>{children}</a>
  }

  return <button {...props} className={classNames} style={style} type={type}>{children}</button>
}
