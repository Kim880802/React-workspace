import './HorizontalImageTextCard.css'

// Use media/metadata slots for custom image fallbacks or dates; dimensions belong to the parent layout.
export default function HorizontalImageTextCard({
  id, image, imageAlt = '', media, label, tag, title, description, metadata, href, rel, className = '', style,
}) {
  const Body = href ? 'a' : 'div'

  return (
    <article id={id} className={['horizontal-image-text-card', className].filter(Boolean).join(' ')} style={style}>
      <Body className="horizontal-image-text-card-body" href={href || undefined} rel={href ? rel : undefined}>
        <div className="horizontal-image-text-card-media">
          {media ?? (image && <img src={image} alt={imageAlt} loading="lazy" />)}
        </div>
        <div className="horizontal-image-text-card-copy">
          {label && <p className="horizontal-image-text-card-label">{label}</p>}
          <div className="horizontal-image-text-card-heading">
            {tag && <span className="horizontal-image-text-card-tag">{tag}</span>}
            <h3 className="horizontal-image-text-card-title" title={title}>{title}</h3>
            {metadata && <div className="horizontal-image-text-card-meta">{metadata}</div>}
          </div>
          {description && <p className="horizontal-image-text-card-description" title={description}>{description}</p>}
        </div>
      </Body>
    </article>
  )
}
