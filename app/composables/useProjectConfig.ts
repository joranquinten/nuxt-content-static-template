import siteConfigRaw from '../../project.config'

const siteConfig = siteConfigRaw as any

export function useProjectConfig() {
    return {
        version: siteConfig.version,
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