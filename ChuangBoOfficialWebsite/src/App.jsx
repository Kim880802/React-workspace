import { useEffect, useState } from 'react'
import Sprite from './assets/Sprite.jsx'
import FloatingActions from './components/FloatingActions/FloatingActions.jsx'
import SiteFooter from './components/SiteFooter/SiteFooter.jsx'
import SiteNavigation from './components/SiteNavigation/SiteNavigation.jsx'
import AboutChuangboPage from './pages/AboutChuangboPage.jsx'
import CaseDetailPage from './pages/CaseDetailPage.jsx'
import CaseStudiesPage, { caseStudiesPath, featuredCases } from './pages/CaseStudiesPage.jsx'
import EcosystemPartnershipsPage from './pages/EcosystemPartnershipsPage.jsx'
import HomePage from './pages/HomePage.jsx'
import NewsCenterPage, { siteNews, newsArticles } from './pages/NewsCenterPage.jsx'
import NewsDetailPage from './pages/NewsDetailPage.jsx'
import ProductsAndServicesPage from './pages/ProductsAndServicesPage.jsx'
import SolutionsPage from './pages/SolutionsPage.jsx'
import ProductDetailPage, { productListPath, zhiwenProduct } from './pages/ProductDetailPage.jsx'
import './App.css'

const announcements = siteNews.slice(0, 3)

const pages = [
  { path: '/', label: '首页', Component: HomePage },
  { path: productListPath, label: '产品与服务', Component: ProductsAndServicesPage },
  { path: '/solutions', label: '解决方案', Component: SolutionsPage },
  { path: caseStudiesPath, label: '案例中心', Component: CaseStudiesPage },
  { path: '/news-center', label: '新闻中心', Component: NewsCenterPage },
  { path: '/ecosystem-partnerships', label: '生态合作', Component: EcosystemPartnershipsPage },
  { path: '/about-chuangbo', label: '关于创博', Component: AboutChuangboPage },
]

const detailProducts = [zhiwenProduct]

const routes = [
  ...pages,
  ...newsArticles.map((article) => ({
    path: article.path,
    parentPath: '/news-center',
    label: article.title,
    Component: NewsDetailPage,
    props: { article },
  })),
  ...detailProducts.map((product) => ({
    path: product.path,
    label: product.title,
    Component: ProductDetailPage,
    props: { product },
  })),
  ...featuredCases.filter((caseStudy) => caseStudy.path).map((caseStudy) => ({
    path: caseStudy.path,
    parentPath: caseStudiesPath,
    label: caseStudy.title + ' · 案例详情',
    Component: CaseDetailPage,
    props: { caseStudy },
  })),
]

function readPath() {
  return window.location.pathname.replace(/\/+$/, '') || '/'
}

function App() {
  const [path, setPath] = useState(readPath)
  const page = routes.find((item) => item.path === path)
  const Page = page?.Component
  const title = page?.label ?? '页面未找到'

  useEffect(() => {
    document.title = `${title} | 创博官网`
  }, [title])

  useEffect(() => {
    const syncPath = () => setPath(readPath())
    window.addEventListener('popstate', syncPath)
    return () => window.removeEventListener('popstate', syncPath)
  }, [])

  function navigate(nextPath) {
    window.history.pushState(null, '', nextPath)
    setPath(nextPath)
    window.scrollTo(0, 0)
  }

  return (
    <>
      <Sprite />
      <SiteNavigation
        items={pages}
        siteNews={announcements}
        currentPath={page?.path}
        activePath={page?.parentPath}
        onNavigate={navigate}
      />
      <main className={Page ? (Page === NewsCenterPage || Page === NewsDetailPage ? 'news-page' : undefined) : 'container page-content'}>
        {Page ? <Page {...page.props} /> : (
          <>
            <h1>{title}</h1>
            <a href="/">返回首页</a>
          </>
        )}
      </main>
      <FloatingActions />
      {Page && <SiteFooter />}
    </>
  )
}

export default App
