export default {
    version: "1.0.0",
    site: {
        name: "Your Business Name",
        url: "https://yourwebsite.com",
        description: "Professional services and solutions for your business needs",
        author: "Your Name Here"
    },
    business: {
        name: "Your Business Name",
        type: "Service",
        contact: {
            email: "contact@yourwebsite.com",
            phone: "+1-555-0123",
            address: "123 Business St, San Francisco, CA 94102"
        },
        location: {
            country: "United States",
            region: "California",
            locality: "San Francisco",
            coordinates: {
                latitude: 37.7749,
                longitude: -122.4194
            }
        }
    },
    seo: {
        keywords: "professional services, business solutions, quality service",
        openGraph: {
            image: "/og-image.png",
            type: "website"
        },
        twitter: {
            card: "summary_large_image"
        }
    },
    analytics: {
        googleAnalyticsId: "GA_MEASUREMENT_ID"
    },
    i18n: {
        defaultLocale: "nl",
        locales: [
            {
            code: "en",
            emoji: "🇬🇧",
            iso: "en-US",
            file: "en-US.json",
            name: "English"
            },
            {
            code: "nl",
            emoji: "🇳🇱",
            iso: "nl-NL",
            file: "nl-NL.json",
            name: "Nederlands"
            }
        ]
    },
    social: {
        facebook: "https://facebook.com/yourbusiness",
        instagram: "https://instagram.com/yourbusiness",
        linkedin: "https://linkedin.com/company/yourbusiness",
        twitter: "https://twitter.com/yourbusiness"
    },
    legal: {
        companyName: "Your Business Name LLC",
        registrationNumber: "12345678",
        vatNumber: "US1234567890",
        legalJurisdiction: "California, United States"
    }
}