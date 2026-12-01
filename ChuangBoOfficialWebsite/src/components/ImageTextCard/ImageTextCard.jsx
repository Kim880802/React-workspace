import './ImageTextCard.css'

// The parent layout controls card dimensions. CSS variables customize the media and text.
export default function ImageTextCard({
  id, image, imageAlt = '', icon, tag, title, description, href, className = '', style,
}) {
  const Body = href ? 'a' : 'div'

  return (
    <article
      id={id}
      className={['image-text-card', !image && 'image-text-card--text', className].filter(Boolean).join(' ')}
      style={style}
    >
      <Body className="image-text-card-body" href={href || undefined}>
        {image && (
          <div className="image-text-card-media">
            <img src={image} alt={imageAlt} loading="lazy" />
          </div>
        )}
        <div className="image-text-card-copy">
          {(icon || tag) && (
            <div className="image-text-card-heading">
              {icon && (
                <span className="image-text-card-icon">
                  <svg width="24" height="24" aria-hidden="true" focusable="false">
                    <use href={'#' + icon} />
                  </svg>
                </span>
              )}
              {tag && <span className="image-text-card-tag">{tag}</span>}
            </div>
          )}
          <h3 className="image-text-card-title" title={title}>{title}</h3>
          {description && <p className="image-text-card-description" title={description}>{description}</p>}
        </div>
      </Body>
    </article>
  )
}
