<template>
    <div class="site-menu">
        <nav>
            <NuxtLink :to="localePath('/portfolio')">{{ t('nav.Portfolio') }}</NuxtLink>
            <NuxtLink :to="localePath('/services')">{{ t('nav.Services') }}</NuxtLink>
            <NuxtLink :to="localePath('/about')">{{ t('nav.About') }}</NuxtLink>
            <NuxtLink :to="localePath('/contact')">{{ t('nav.Contact') }}</NuxtLink>
        </nav>
        <LanguagePicker class="lang" />
    </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath()
const { t } = useI18n()
</script>

<style lang="css" scoped>
.site-menu {
    display: flex;
    gap: var(--space-xs);
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
}

@media (min-width: 480px) {
    .site-menu {
        flex-direction: row;
        gap: 1rem;
    }
}

nav {
    display: flex;
    gap: var(--space-md);
}

nav a {
    color: var(--color-link);
    text-decoration: none;
    transition: color var(--transition-fast);
}

nav a:hover {
    color: var(--color-link-hover);
}
</style>