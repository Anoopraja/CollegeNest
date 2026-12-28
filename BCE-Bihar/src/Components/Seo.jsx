import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_ORIGIN = 'https://collegenest.anooplofi.me'

const pages = {
  '/': {
    title: 'CollegeNest | Bihar Engineering Colleges, Reviews & Guidance',
    description: 'Explore engineering colleges in Bihar, student reviews, admission counselling, syllabi, skills, and practical study guidance with CollegeNest.',
    keywords: 'Bihar engineering colleges, college reviews, engineering admission Bihar, BEU counselling, CollegeNest',
  },
  '/college': {
    title: 'Engineering Colleges in Bihar | CollegeNest',
    description: 'Compare engineering colleges in Bihar, explore courses and facilities, and read student reviews on CollegeNest.',
    keywords: 'engineering colleges Bihar, Bihar college list, college comparison, college reviews',
  },
  '/community': {
    title: 'CollegeNest Student Community',
    description: 'Connect with students in the CollegeNest community.',
    keywords: 'CollegeNest student community, student chat',
    noindex: true,
  },
  '/contact': {
    title: 'Contact CollegeNest | Student Support',
    description: 'Contact the CollegeNest team with questions, suggestions, or corrections about Bihar engineering colleges and student resources.',
    keywords: 'contact CollegeNest, CollegeNest support, Bihar college information',
  },
  '/counselling': {
    title: 'Bihar Engineering Counselling Guide | CollegeNest',
    description: 'Understand Bihar engineering admission counselling, registration, choice filling, seat allotment, and reporting with CollegeNest.',
    keywords: 'Bihar engineering counselling, BEU counselling, engineering admission, choice filling, seat allotment',
  },
  '/roadmap': {
    title: 'Engineering Student Roadmap | CollegeNest',
    description: 'Plan your engineering studies with practical learning paths, syllabus guidance, and skills to build throughout college.',
    keywords: 'engineering student roadmap, engineering skills, study plan, CollegeNest',
  },
  '/skills': {
    title: 'Engineering Skills and Learning Paths | CollegeNest',
    description: 'Explore in-demand engineering skills, learning paths, and resources to guide your technical growth.',
    keywords: 'engineering skills, technical skills, programming learning paths, CollegeNest',
  },
  '/syllabus': {
    title: 'Engineering Syllabus | CollegeNest',
    description: 'Explore engineering syllabus resources and study guidance for your college journey with CollegeNest.',
    keywords: 'engineering syllabus, Bihar engineering syllabus, study resources, CollegeNest',
  },
  '/wheretostudy': {
    title: 'Where to Study | Engineering Learning Resources | CollegeNest',
    description: 'Find tutorials, courses, documentation, and other resources for learning engineering skills.',
    keywords: 'engineering learning resources, programming tutorials, online courses, CollegeNest',
  },
  '/user/login': {
    title: 'Sign In | CollegeNest',
    description: 'Sign in to your CollegeNest account.',
    noindex: true,
  },
  '/user/register': {
    title: 'Create an Account | CollegeNest',
    description: 'Create a CollegeNest account to join the student community.',
    noindex: true,
  },
  '/chat': {
    title: 'CollegeNest Support Chat',
    description: 'Chat with the CollegeNest support team.',
    noindex: true,
  },
}

function getPageMetadata(pathname) {
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const matchedPage = pages[normalizedPath]

  if (matchedPage) return matchedPage

  if (/^\/community\/[^/]+$/.test(normalizedPath)) {
    return {
      title: 'CollegeNest Community Chat',
      description: 'Join the CollegeNest student community chat.',
      noindex: true,
    }
  }

  if (/^\/college\/[^/]+$/.test(normalizedPath)) {
    return {
      title: 'Engineering College Details and Reviews | CollegeNest',
      description: 'Explore college information, facilities, branches, and student reviews on CollegeNest.',
      keywords: 'engineering college details, Bihar college reviews, engineering branches',
    }
  }

  if (/^\/user\/profile\/[^/]+$/.test(normalizedPath)) {
    return {
      title: 'Student Profile | CollegeNest',
      description: 'View your CollegeNest student profile.',
      noindex: true,
    }
  }

  if (/^\/admin\/profile\/[^/]+$/.test(normalizedPath)) {
    return {
      title: 'Admin Dashboard | CollegeNest',
      description: 'Manage CollegeNest platform settings and information.',
      noindex: true,
    }
  }

  return {
    title: 'CollegeNest',
    description: 'College information, student reviews, admission guidance, and learning resources for engineering students in Bihar.',
    noindex: true,
  }
}

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = getPageMetadata(pathname)
    const canonicalUrl = new URL(pathname === '/' ? '/' : pathname.replace(/\/+$/, ''), SITE_ORIGIN).href
    const robots = page.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'

    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('name', 'robots', robots)
    setMeta('name', 'keywords', page.keywords || '')
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', 'CollegeNest')
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:image', `${SITE_ORIGIN}/logo.jpg`)
    setMeta('property', 'og:image:alt', 'CollegeNest')
    setMeta('name', 'twitter:card', 'summary')
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)
    setMeta('name', 'twitter:image', `${SITE_ORIGIN}/logo.jpg`)
    setMeta('name', 'twitter:image:alt', 'CollegeNest')

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = canonicalUrl

    let structuredData = document.getElementById('collegenest-structured-data')
    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.id = 'collegenest-structured-data'
      structuredData.type = 'application/ld+json'
      document.head.appendChild(structuredData)
    }
    structuredData.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${SITE_ORIGIN}/#organization`,
          name: 'CollegeNest',
          url: `${SITE_ORIGIN}/`,
          logo: `${SITE_ORIGIN}/logo.jpg`,
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_ORIGIN}/#website`,
          name: 'CollegeNest',
          url: `${SITE_ORIGIN}/`,
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          inLanguage: 'en',
        },
        {
          '@type': 'WebPage',
          name: page.title,
          description: page.description,
          url: canonicalUrl,
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          inLanguage: 'en',
        },
      ],
    })
  }, [pathname])

  return null
}