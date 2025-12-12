<template>
    <button @click="requestCheck">{{ $t('actions.cta.requestCheck') }}</button>
</template>

<script setup lang="ts">
const { locale } = useI18n()

const requestTarget = computed(() => {
    return locale.value === 'nl' ? 'laten-we-praten' : 'lets-talk'
});

const requestCheck = () => {
    const router = useRouter();
    router.replace({ hash: `#${requestTarget.value}` });

};
</script>

<style lang="css" scoped>
button {
    margin: var(--space-xl) auto;
    display: block;
    width: 140px;
    background-color: var(--sea-green);
    color: var(--color-white);
    border: none;
    padding: var(--space-xs) var(--space-md);
    border-radius: 100%;
    aspect-ratio: 1 / 1;
    font-size: var(--font-size-md);
    cursor: pointer;
    transition: background-color 0.3s ease;
    transform: rotate(-12deg);
}

button:hover {
    background-color: var(--color-primary);
}

button:focus {
    outline: 2px solid var(--color-accent);
}
</style>