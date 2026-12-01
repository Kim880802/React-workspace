import PageTitleOrb from './PageTitleOrb.jsx'
import './PageTitle.css'

export default function PageTitle({ title, description, parent, breadcrumbLabel = title }) {
  return (
    <div className="page-title">
      <PageTitleOrb />
      <div className="container">
        <nav className="page-title-breadcrumb" aria-label="面包屑导航">
          <ol>
            <li><a href="/">首页</a></li>
            {parent && (
              <li>
                <span aria-hidden="true">/</span>
                <a href={parent.href}>{parent.label}</a>
              </li>
            )}
            <li aria-current="page">
              <span aria-hidden="true">/</span>
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>
        <h1>{title}</h1>
        {description && <p className="page-title-description">{description}</p>}
      </div>
    </div>
  )
}
