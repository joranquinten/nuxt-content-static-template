<template>
  <div />
</template>

<script setup>
// This component injects LocalBusiness structured data
// It helps search engines understand the business context

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://bistaweb.com/#business",
  "name": "Your Business Name",
  "alternateName": "Your Business Name Development",
  "description": "Professional web development services for small businesses on Bonaire. Specializing in mobile-friendly, fast-loading websites for tourism companies, diving schools, guesthouses, and local businesses.",
  "url": "https://bistaweb.com",
  "telephone": "+599-701-4444",
  "email": "info@bistaweb.com",
  "founder": {
    "@type": "Person",
    "name": "Your Name",
    "jobTitle": "Web Developer & Founder",
    "sameAs": [
      "https://linkedin.com/in/joranquinten"
    ]
  },
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "BQ",
    "addressRegion": "Bonaire",
    "addressLocality": "Bonaire",
    "postalCode": "0000",
    "streetAddress": "Bonaire"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "12.1784",
    "longitude": "-68.2385"
  },
  "areaServed": [
    {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": "12.1784",
        "longitude": "-68.2385"
      },
      "geoRadius": "50000"
    },
    {
      "@type": "Place",
      "name": "Bonaire"
    },
    {
      "@type": "Place",
      "name": "Caribbean Netherlands"
    }
  ],
  "serviceType": [
    "Web Development",
    "Website Design",
    "SEO Services",
    "Mobile Optimization",
    "Performance Optimization",
    "Tourism Website Development"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Web Development Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Website Performance Optimization",
          "description": "Speed up your website for better user experience and search rankings"
        }
      },
      {
        "@type": "Offer", 
        "itemOffered": {
          "@type": "Service",
          "name": "Mobile-First Web Design",
          "description": "Responsive websites that work perfectly on all devices"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service", 
          "name": "SEO & Search Optimization",
          "description": "Improve your website's visibility in search engines and AI tools"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Tourism Website Development", 
          "description": "Specialized websites for diving schools, guesthouses, and tour operators"
        }
      }
    ]
  },
  "audience": {
    "@type": "Audience",
    "audienceType": "Small Business Owners",
    "geographicArea": {
      "@type": "Place",
      "name": "Bonaire, Caribbean Netherlands"
    }
  },
  "knowsAbout": [
    "Web Development",
    "Small Business Marketing",
    "Tourism Industry",
    "Caribbean Business",
    "Mobile-First Design",
    "Search Engine Optimization",
    "Website Performance"
  ],
  "slogan": "Professional web development for small businesses on Bonaire",
  "logo": {
    "@type": "ImageObject",
    "url": "https://bistaweb.com/icons/icon.png",
    "width": "512",
    "height": "512"
  },
  "image": {
    "@type": "ImageObject", 
    "url": "https://bistaweb.com/icons/icon.png"
  },
  "sameAs": [
    "https://bistaweb.com"
  ],
  "currenciesAccepted": "USD, EUR",
  "paymentAccepted": "Cash, Credit Card, Bank Transfer",
  "priceRange": "$$",
  "openingHours": "Mo-Fr 09:00-17:00",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "5",
    "reviewCount": "10",
    "bestRating": "5",
    "worstRating": "1"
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