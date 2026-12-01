import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import companyProfileImage from '../assets/images/371.jpg'
import { useEffect, useRef } from 'react'
import BrandButton from '../components/BrandButton/BrandButton.jsx'
import HomeContact, { contactEmailHref, productTrialHref } from '../components/HomeContact/HomeContact.jsx'
import PageTitle from '../components/PageTitle/PageTitle.jsx'
import './AboutChuangboPage.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const phoneHref = 'tel:087163603377'

const pageContent = {
  title: '关于创博',
  description: '了解创博的发展历程、研发能力与服务团队。',
  profile: {
    title: '公司简介',
    englishTitle: 'COMPANY PROFILE',
    image: companyProfileImage,
    imageAlt: '现代办公楼建筑示意图',
    companyName: '云南创博信息技术有限公司',
    paragraphs: [
      '立足云南，深耕政企信息化、数字化与信创安全领域，致力于成为全社会值得信赖的AI服务商。我们以“让智能技术赋能每位客户未来”为使命，秉持“为客户创造自主可控的智慧力量”的理念，依托国产大模型与私有化部署能力，为政企客户提供高价值、可落地、可信赖的AI产品与服务。',
      '公司成立于2013年，历经十余年发展，现已成长为拥有220+专业团队、10+直属服务部门、服务超万家客户的本地化AI综合服务商。',
      '2026年，我们正式推出自主研发的三大政务AI产品「智文睿见」「智巡睿见」「智谈睿纪」，全面赋能党政机关智能化转型。',
    ],
  },
  history: {
    title: '发展历程',
    textColor: 'rgb(var(--color-text-primary))',
    mutedTextColor: 'rgb(var(--color-text-secondary))',
    activeColor: 'rgb(var(--color-primary))',
    backgroundColor: 'rgb(var(--color-surface-blue-subtle))',
    duration: 1.4,
    scrollLabel: '滚动探索发展历程',
    subtitle: '我们的使命：为每位客户创造自主可控的智慧力量',
  },
  cultureTitle: '企业文化',
  honors: { title: '资质荣誉', description: '资质与荣誉资料待补充。' },
  contact: {
    title: '联系我们',
    cards: [
      { title: '业务咨询', description: '电话沟通解决您的问题和需求', href: phoneHref, label: '立即咨询' },
      { title: '产品试用', description: '登记需求，预约演示或试用', href: productTrialHref, label: '申请试用' },
    ],
    headquarters: {
      title: '公司总部',
      fields: [
        { label: '地址', value: '云南省昆明市盘龙区万华路96号天宇创智中心28楼' },
        { label: '电话', value: '0871-63603377', href: phoneHref },
        { label: '邮编', value: '650224' },
        { label: '邮箱', value: 'cb@cbxxjs.cn', href: contactEmailHref },
      ],
    },
  },
}

const culture = [
  { title: '企业愿景', values: ['创平台', '博远大', '铸品牌', '造幸福'] },
  { title: '战略方向', values: ['服务至上', '产品至上', '价值至上', '终端为王', '直销为王', '渠道致胜'] },
  { title: '企业宗旨', values: ['以信为根', '以人为本', '追求卓越', '协同共赢'] },
  { title: '经营原则', values: ['健康经营', '安全经营', '长久经营', '持续经营'] },
]

// Annual draft: phase achievements come from the supplied brief; individual years and added activities are illustrative.
const milestones = [
  {
    year: '2013', phase: '奠基 / 明确方向', title: '公司成立，开启征程',
    points: ['2013年11月公司正式成立', '明确面向政企客户的信息化服务定位', '启动基础服务与项目交付团队建设'],
  },
  {
    year: '2014', phase: '奠基 / 明确方向', title: '夯实能力，积累经验',
    points: ['推进系统集成能力与资质建设', '完善项目实施、验收与服务流程', '梳理安全保密领域的服务需求'],
  },
  {
    year: '2015', phase: '奠基 / 明确方向', title: '明确方向，扎根发展',
    points: ['取得系统集成三级资质', '确立安全保密核心方向', '迁入天宇创智中心'],
  },
  {
    year: '2016', phase: '深耕 / 布局信创', title: '完善资质，深化服务',
    points: ['取得涉密集成及运维资质', '完善安全保密项目的交付规范', '加强运行维护与技术支持协同'],
  },
  {
    year: '2017', phase: '深耕 / 布局信创', title: '安全认证，规范提升',
    points: ['通过CCRC信息安全服务资质认证', '梳理信息安全服务标准与工作清单', '完善项目质量与服务过程管理'],
  },
  {
    year: '2018', phase: '深耕 / 布局信创', title: '布局信创，启动研发',
    points: ['启动信创应用系列产品研发', '围绕国产软硬件开展适配与验证', '积累政企办公与业务协同场景需求'],
  },
  {
    year: '2019', phase: '深耕 / 布局信创', title: '产品成形，场景验证',
    points: ['完成信创应用系列产品开发', '开展基础办公场景的功能验证', '整理产品部署、使用与交付资料'],
  },
  {
    year: '2020', phase: '深耕 / 布局信创', title: '以赛促研，检验成果',
    points: ['获信创“大比武”基础办公应用开发赛道一等奖', '沉淀应用开发与系统适配经验', '推动研发成果与项目需求衔接'],
  },
  {
    year: '2021', phase: '成长 / 自研上市', title: '积累成果，强化自研',
    points: ['软件著作权累计达40余项', '完善研发成果与知识产权管理', '推动通用功能与行业能力复用'],
  },
  {
    year: '2022', phase: '成长 / 自研上市', title: '自研上市，走向应用',
    points: ['自研产品全面上市', '完善产品演示、培训与技术支持资料', '围绕实际项目持续收集产品反馈'],
  },
  {
    year: '2023', phase: '成长 / 自研上市', title: '数字转型，协同提效',
    points: ['全面启动数字化转型', '梳理业务、研发与交付协同流程', '推动项目经验和服务知识沉淀'],
  },
  {
    year: '2024', phase: '成长 / 自研上市', title: '专精发展，持续创新',
    points: ['获评专精特新中小企业', '聚焦优势产品与专业服务能力建设', '持续推进核心能力研发与产品迭代'],
  },
  {
    year: '2025', phase: '进阶 / AI+行业应用', title: '战略进阶，体系成形',
    points: ['确立四大业务板块', '确立核心技术体系', '梳理AI与政企行业业务的融合方向'],
  },
  {
    year: '2026', phase: '进阶 / AI+行业应用', title: 'AI赋能，走进业务',
    points: ['推进AI+在政企领域的应用', '围绕实际业务开展应用场景验证', '持续打磨自研产品、交付与服务能力'],
  },
]

function CompanyProfile() {
  const { title, englishTitle, image, imageAlt, companyName, paragraphs } = pageContent.profile
  return (
    <section className="about-section about-profile-section" id="company-profile" aria-labelledby="company-profile-title">
      <div className="container about-profile">
        <figure className="about-profile-visual">
          <img src={image} alt={imageAlt} loading="lazy" />
        </figure>
        <div className="about-profile-heading">
          <h2 id="company-profile-title">{title}</h2>
          <span lang="en">{englishTitle}</span>
        </div>
        <div className="about-profile-copy">
          <p className="about-profile-company-name">{companyName}</p>
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  )
}

function CompanyHistory() {
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const settings = pageContent.history

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(min-width: 62rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference)', () => {
      const track = trackRef.current
      const viewport = viewportRef.current
      const cards = gsap.utils.toArray('.about-history-milestone', track)
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)
      if (cards.length < 2 || distance() === 0) return

      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => '+=' + Math.max(distance() * 0.35, window.innerHeight * 0.65),
          pin: true,
          scrub: 0.35,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      cards.forEach((card) => {
        const stem = card.querySelector('.about-history-stem')
        const copy = card.querySelector('.about-history-copy')
        const year = card.querySelector('time')
        const dot = card.querySelector('.about-history-dot')
        gsap.set(stem, { scaleY: 0, transformOrigin: card.dataset.position === 'above' ? 'bottom center' : 'top center' })
        gsap.set(copy, { y: card.dataset.position === 'above' ? -20 : 20, opacity: 0 })
        gsap.timeline({
          scrollTrigger: {
            trigger: card,
            containerAnimation: slide,
            start: 'center 75%',
            toggleActions: 'play none none reverse',
          },
        })
          .to(year, { color: settings.activeColor, duration: settings.duration * 0.3 }, 0)
          .to(dot, { backgroundColor: settings.activeColor, borderColor: settings.activeColor, duration: settings.duration * 0.3 }, 0)
          .to(stem, { scaleY: 1, duration: settings.duration * 0.4, ease: 'power2.out' }, 0)
          .to(copy, { y: 0, opacity: 1, duration: settings.duration * 0.5, ease: 'power2.out' }, settings.duration * 0.2)
      })
    })
    return () => media.revert()
  }, { scope: sectionRef })

  return (
    <section
      className="about-history"
      id="company-history"
      ref={sectionRef}
      aria-labelledby="company-history-title"
      style={{
        '--history-text': settings.textColor,
        '--history-muted': settings.mutedTextColor,
        '--history-active': settings.activeColor,
        '--history-background': settings.backgroundColor,
      }}
    >
      <div className="container about-history-heading">
        <div>
          <h2 id="company-history-title">{settings.title}</h2>
          <p>{settings.subtitle}</p>
        </div>
        <span className="about-history-period">{milestones[0]?.year} — {milestones.at(-1)?.year}</span>
      </div>
      <div className="container about-history-viewport" ref={viewportRef} tabIndex={0} aria-label="横向发展时间线">
        <ol className="about-history-track" ref={trackRef}>
          {milestones.map(({ year, phase, title, points }, index) => (
            <li className="about-history-milestone" data-position={index % 2 === 0 ? 'above' : 'below'} key={year}>
              <time dateTime={year}>{year}</time>
              <span className="about-history-dot" aria-hidden="true" />
              <span className="about-history-stem" aria-hidden="true" />
              <div className="about-history-copy">
                <span className="about-history-phase">{phase}</span>
                <h3>{title}</h3>
                <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <p className="container about-history-hint">{settings.scrollLabel}<span aria-hidden="true"> ↘</span></p>
    </section>
  )
}

function CompanyCulture() {
  return (
    <section className="about-section" id="company-culture" aria-labelledby="company-culture-title">
      <div className="container">
        <h2 id="company-culture-title">{pageContent.cultureTitle}</h2>
        <div className="about-culture-grid">
          {culture.map(({ title, values }) => (
            <article className="about-culture-card" key={title}>
              <h3>{title}</h3>
              <ul>{values.map((value) => <li key={value}>{value}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function CompanyHonors() {
  return (
    <section className="about-section about-section--tinted" id="company-honors" aria-labelledby="company-honors-title">
      <div className="container">
        <h2 id="company-honors-title">{pageContent.honors.title}</h2>
        <p className="about-subtitle">{pageContent.honors.description}</p>
      </div>
    </section>
  )
}

function CompanyContact() {
  const { title, cards, headquarters } = pageContent.contact
  return (
    <section className="about-section" id="about-contact" aria-labelledby="about-contact-title">
      <div className="container">
        <h2 id="about-contact-title">{title}</h2>
        <div className="about-contact-grid">
          {cards.map(({ title, description, href, label }) => (
            <article className="about-contact-card" key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              <BrandButton href={href}>{label}</BrandButton>
            </article>
          ))}
          <article className="about-headquarters">
            <h3>{headquarters.title}</h3>
            <address>
              <dl>
                {headquarters.fields.map(({ label, value, href }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{href ? <a href={href}>{value}</a> : value}</dd>
                  </div>
                ))}
              </dl>
            </address>
          </article>
        </div>
      </div>
    </section>
  )
}

export default function AboutChuangboPage() {
  useEffect(() => {
    if (window.location.hash === '#about-contact') {
      document.getElementById('about-contact')?.scrollIntoView()
    }
  }, [])

  return (
    <>
      <PageTitle title={pageContent.title} description={pageContent.description} />
      <CompanyProfile />
      <CompanyHistory />
      <CompanyCulture />
      <CompanyHonors />
      <CompanyContact />
      <HomeContact href="#about-contact" />
    </>
  )
}
