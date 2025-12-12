// https://nuxt.com/docs/api/configuration/nuxt-config
import siteConfig from './site.config'

// Helper function to generate routes for all locales
function generateLocalizedRoutes(baseRoutes: string[]) {
  const routes: string[] = []
  
  // Add routes without prefix for default locale
  baseRoutes.forEach(route => {
    routes.push(route)
  })
  
  // Add routes with locale prefix for non-default locales
  siteConfig.i18n.locales.forEach(locale => {
    if (locale.code !== siteConfig.i18n.defaultLocale) {
      baseRoutes.forEach(route => {
        routes.push(`/${locale.code}${route}`)
      })
    }
  })
  
  return routes
}

const legalPages = ['/disclaimer', '/privacy', '/terms-and-conditions']
const allLegalRoutes = generateLocalizedRoutes(legalPages)

export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: {
        lang: siteConfig.i18n.defaultLocale
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'robots', content: 'index, follow' },
        { name: 'author', content: siteConfig.site.author },
        { name: 'geo.region', content: `${siteConfig.business.location.country.split(' ').pop().toUpperCase()}-${siteConfig.business.location.region.toUpperCase()}` },
        { name: 'geo.placename', content: siteConfig.business.location.locality },
        { name: 'geo.position', content: `${siteConfig.business.location.coordinates.latitude};${siteConfig.business.location.coordinates.longitude}` },
        { name: 'ICBM', content: `${siteConfig.business.location.coordinates.latitude}, ${siteConfig.business.location.coordinates.longitude}` },
        { name: 'DC.title', content: `${siteConfig.site.name} - Professional Services` },
        { name: 'DC.description', content: siteConfig.site.description },
        { name: 'DC.creator', content: siteConfig.site.author },
        { name: 'DC.language', content: siteConfig.i18n.locales.map(l => l.code).join(', ') },
        { name: 'DC.coverage', content: `${siteConfig.business.location.locality}, ${siteConfig.business.location.region}` },
        { name: 'DC.type', content: siteConfig.business.type },
        { name: 'business.contact_data.country_name', content: siteConfig.business.location.country },
        { name: 'business.contact_data.region', content: siteConfig.business.location.region },
        { name: 'business.contact_data.locality', content: siteConfig.business.location.locality },
        { name: 'keywords', content: siteConfig.seo.keywords },
        // Open Graph meta tags
        { property: 'og:type', content: siteConfig.seo.openGraph.type },
        { property: 'og:title', content: `${siteConfig.site.name} - Professional Services` },
        { property: 'og:description', content: siteConfig.site.description },
        { property: 'og:url', content: siteConfig.site.url },
        { property: 'og:image', content: `${siteConfig.site.url}${siteConfig.seo.openGraph.image}` },
        { property: 'og:image:type', content: 'image/png' },
        { property: 'og:locale', content: siteConfig.i18n.locales.filter(l => l.code === siteConfig.i18n.defaultLocale)[0]?.iso.replace('-', '_') || 'nl_NL' },
        { property: 'og:locale:alternate', content: siteConfig.i18n.locales.filter(l => l.code !== siteConfig.i18n.defaultLocale)[0]?.iso.replace('-', '_') || 'en_US' },
        // Twitter Card meta tags
        { name: 'twitter:card', content: siteConfig.seo.twitter.card },
        { name: 'twitter:title', content: `${siteConfig.site.name} - Professional Services` },
        { name: 'twitter:description', content: siteConfig.site.description },
        { name: 'twitter:image', content: `${siteConfig.site.url}${siteConfig.seo.openGraph.image}` }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '128x128', href: '/icons/favicon-128x128.png' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/icons/favicon-96x96.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/icons/favicon-16x16.png' },
        { rel: 'canonical', href: siteConfig.site.url }
      ]
    }
  },
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: ['~/styles/main.css'],
  modules: [
    '@nuxtjs/sitemap',
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    '@nuxt/ui',
    '@nuxt/icon',
    'nuxt-purgecss',
    '@nuxtjs/i18n',
    'nuxt-gtag',
    'nuxt-swiper',
    'nuxt-gtag',
  ],
  i18n: {
    baseUrl: siteConfig.site.url,
    defaultLocale: siteConfig.i18n.defaultLocale,
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    },
    locales: siteConfig.i18n.locales,
    langDir: 'locales/'
  },
  gtag: {
    id: siteConfig.analytics.googleAnalyticsId
  },
  site: {
    url: siteConfig.site.url
  },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        ...siteConfig.i18n.locales.filter(l => l.code !== siteConfig.i18n.defaultLocale).map(l => `/${l.code}`),
        ...allLegalRoutes
      ]
    }
  },
  routeRules: (() => {
    const rules: Record<string, { prerender: boolean } | { cors: boolean }> = {
      // Homepage - prerender with cache
      '/': { prerender: true },
      // API routes (if any) - no prerender
      '/api/**': { cors: true },
    }
    
    // Locale-specific homepages
    siteConfig.i18n.locales.filter(l => l.code !== siteConfig.i18n.defaultLocale).forEach(l => {
      rules[`/${l.code}`] = { prerender: true }
    })
    
    // Static legal pages - prerender with cache
    allLegalRoutes.forEach(route => {
      rules[route] = { prerender: true }
    })
    
    return rules
  })(),
})