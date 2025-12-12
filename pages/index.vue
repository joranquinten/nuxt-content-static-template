<script setup lang="ts">
const { locale } = useI18n()
const langPath = `${locale.value}`

const { data: content } = await useAsyncData(langPath, () =>
    queryCollection(`content`)
        .where('path', 'LIKE', `/sections/${langPath}%`)
        .order('order', 'ASC')
        .skip(1)
        .limit(100)
        .all()
)

// Homepage SEO meta tags
const title = locale.value === 'en' 
  ? 'Bista Web - Professional Web Development Services on Bonaire'
  : 'Bista Web - Professionele Webontwikkeling op Bonaire'

const description = locale.value === 'en'
  ? 'Professional web development services for small businesses on Bonaire. Specializing in mobile-friendly, fast-loading websites for tourism companies, diving schools, and local businesses. 15+ years experience.'
  : 'Professionele webontwikkeling voor kleine bedrijven op Bonaire. Gespecialiseerd in mobiel-vriendelijke, snelle websites voor toerisme, duikscholen en lokale bedrijven. 15+ jaar ervaring.'

const keywords = locale.value === 'en'
  ? 'web development Bonaire, website design Caribbean, small business websites, tourism websites Bonaire, diving school websites, mobile responsive design, SEO Bonaire, web developer Caribbean Netherlands, Joran Quinten'
  : 'webontwikkeling Bonaire, website ontwerp Caribisch Nederland, kleine bedrijf websites, toerisme websites Bonaire, duikschool websites, mobiele responsive design, SEO Bonaire, web ontwikkelaar Caribisch Nederland, Joran Quinten'

useSeoMeta({
  title,
  description,
  keywords,
  author: 'Joran Quinten - Bista Web',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  
  // Open Graph tags
  ogTitle: title,
  ogDescription: description,
  ogImage: 'https://yourwebsite.com/icons/icon.png',
  ogImageAlt: 'Bista Web Logo - Web Development Services on Bonaire',
  ogUrl: 'https://yourwebsite.com',
  ogType: 'website',
  ogLocale: locale.value === 'en' ? 'en_US' : 'nl_NL',
  ogSiteName: 'Bista Web',
  
  // Twitter Card tags
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: 'https://yourwebsite.com/icons/icon.png',
  twitterImageAlt: 'Bista Web Logo - Web Development Services on Bonaire',
  
  // Theme color
  themeColor: '#0ea5e9'
})

// Additional meta tags including geo data
useHead({
  meta: [
    { name: 'geo.region', content: 'BQ-BO' },
    { name: 'geo.placename', content: 'Bonaire' },
    { name: 'geo.position', content: '12.1784;-68.2385' },
    { name: 'ICBM', content: '12.1784, -68.2385' },
    { name: 'business.contact_data.country_name', content: 'Caribbean Netherlands' },
    { name: 'business.contact_data.region', content: 'Bonaire' }
  ],
  link: [
    { rel: 'canonical', href: `https://yourwebsite.com${locale.value === 'en' ? '/en' : ''}` }
  ]
})
</script>

<template>
    <div class="container">    
        <HomeSection class="home-section"/>

        <ContentRenderer v-for="section in content" :key="section.id" :value="section" />
    </div>
</template>

<style lang="css" scoped>
.container {
    display: flex;
    flex-direction: column;
    gap: var(--space-xl);
    padding: var(--space-xs);
    margin-block-start: var(--space-xxl);
    margin-block-end: var(--space-s);
    position: relative;
}
</style>