<template>
    <footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <FooterMenu />
                </div>
            </div>

            <div class="footer-bottom">
                <p>&copy; {{ currentYear }} {{ name }}. {{ t('legal.All rights reserved') }}
                </p>
                <p>{{ t('legal.Company number') }}
                    <NuxtLink
to="https://www.kvk.nl/bestellen/#/73628603000041645065?origin=search"
                        :title="t('legal.Company number')">73628603
                    </NuxtLink>
                </p>
                <p class="version">v{{ version }}</p>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
const projectConfig = useProjectConfig()

const name = projectConfig.site.name
const version = projectConfig.version

const { t } = useI18n()

const currentYear = new Date().getFullYear();
</script>

<style lang="css" scoped>
footer {
    background: var(--neutral);
    color: var(--light-text);
    /* the top of the footer should have a shadow going down */
    box-shadow: var(--shadow-inset-md);
    padding-block-start: var(--space-md);
}

footer a {
    color: var(--light-text);
    text-decoration: none;
}

.container {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
    padding: var(--space-xs);
}

.footer-bottom {
    text-align: center;
    font-size: var(--font-size-sm);
}
</style>