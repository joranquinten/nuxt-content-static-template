<template>
    <nav>
        <NuxtLink :to="localePath('/')">{{ t('nav.Home') }}</NuxtLink>
        <NuxtLink :to="localePath('/privacy')">{{ t('nav.Privacy') }}</NuxtLink>
        <NuxtLink :to="localePath('/disclaimer')">{{ t('nav.Disclaimer') }}</NuxtLink>
        <NuxtLink :to="localePath('/terms-and-conditions')">{{ t('nav.TermsAndConditions') }}</NuxtLink>
    </nav>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const { t } = useI18n()
</script>

<style lang="css" scoped>
nav {
    max-width: var(--breakpoint-tablet);
    display: flex;
    gap: var(--space-xs);
    flex-direction: column;
    align-items: center;
    justify-content: space-evenly;
    margin-inline: auto;
}

@media (min-width: 480px) {
    nav {
        flex-direction: row;
        gap: 1rem;
    }
}

nav a {
    color: var(--accent);
    font-weight: 500;
    border-bottom-color: var(--color-link-hover);
}

nav a:hover, nav a:focus {
    color: var(--background);
}
</style>