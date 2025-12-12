<template>
  <div />
</template>

<script setup>
// This component injects WebSite structured data
// It helps search engines understand the website structure

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://bistaweb.com/#website",
  "url": "https://bistaweb.com",
  "name": "Your Business Name",
  "description": "Professional web development services for small businesses on Bonaire",
  "publisher": {
    "@type": "Organization",
    "@id": "https://bistaweb.com/#business"
  },
  "inLanguage": ["nl-NL", "en-US"],
  "copyrightYear": "2025",
  "copyrightHolder": {
    "@type": "Organization",
    "@id": "https://bistaweb.com/#business"
  }
}

useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(structuredData)
    }
  ]
})
</script>