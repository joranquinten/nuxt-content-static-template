<script setup lang="ts">
const { params } = useRoute()
const { locale } = useI18n()
const slug = params.slug as string
const langPath = `${locale.value}/${slug}`

console.log('Loading page:', `/pages/${langPath}`)

const { data: page } = await useAsyncData(`pages-${langPath}`, () => 
    queryCollection('pages').path(`/pages/${langPath}`)
        .select()
        .first()
)

// Enhanced meta tags for dynamic pages
const pageTitle = page.value?.title?.toString() || slug
const baseTitle = locale.value === 'en' 
  ? 'Bista Web - Web Development Services on Bonaire'
  : 'Bista Web - Webontwikkeling op Bonaire'

const fullTitle = `${pageTitle} | ${baseTitle}`
const pageDescription = page.value?.description || (locale.value === 'en' 
  ? `${pageTitle} - Professional web development services for small businesses on Bonaire by Bista Web`
  : `${pageTitle} - Professionele webontwikkeling voor kleine bedrijven op Bonaire door Bista Web`)

const keywords = locale.value === 'en'
  ? `${pageTitle}, web development Bonaire, ${slug}, Bista Web, small business websites, Caribbean Netherlands`
  : `${pageTitle}, webontwikkeling Bonaire, ${slug}, Bista Web, kleine bedrijf websites, Caribisch Nederland`

useSeoMeta({
  title: fullTitle,
  description: pageDescription,
  keywords,
  author: 'Joran Quinten - Bista Web',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  
  // Open Graph tags
  ogTitle: fullTitle,
  ogDescription: pageDescription,
  ogImage: 'https://yourwebsite.com/icons/icon.png',
  ogImageAlt: 'Bista Web Logo - Web Development Services on Bonaire',
  ogUrl: `https://yourwebsite.com/${locale.value === 'en' ? 'en/' : ''}${slug}`,
  ogType: 'article',
  ogLocale: locale.value === 'en' ? 'en_US' : 'nl_NL',
  ogSiteName: 'Bista Web',
  
  // Twitter Card tags
  twitterCard: 'summary_large_image',
  twitterTitle: fullTitle,
  twitterDescription: pageDescription,
  twitterImage: 'https://yourwebsite.com/icons/icon.png',
  twitterImageAlt: 'Bista Web Logo - Web Development Services on Bonaire',
  twitterSite: '@yourwebsite',
  twitterCreator: '@joranquinten',
  
  // Theme color
  themeColor: '#0ea5e9'
})

// Additional meta tags and canonical URL
useHead({
  meta: [
    { name: 'geo.region', content: 'BQ-BO' },
    { name: 'geo.placename', content: 'Bonaire' },
    { name: 'business.contact_data.country_name', content: 'Caribbean Netherlands' },
    { name: 'business.contact_data.region', content: 'Bonaire' }
  ],
  link: [
    { rel: 'canonical', href: `https://yourwebsite.com/${locale.value === 'en' ? 'en/' : ''}${slug}` }
  ]
})
</script>

<template>
    <ContentRenderer v-if="page" :key="slug" :value="page" />
    <div v-else>Page {{ slug }} not found!</div>
</template>