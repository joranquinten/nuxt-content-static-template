import siteConfigRaw from '../site.config'

const siteConfig = siteConfigRaw as any

export function useSiteConfig() {
    return {
        config: siteConfig,
        site: () => siteConfig.site,
        business: () => siteConfig.business,
        social: () => siteConfig.social,
        legal: () => siteConfig.legal,
        seo: () => siteConfig.seo,
        analytics: () => siteConfig.analytics,
        i18n: () => siteConfig.i18n
    }
}