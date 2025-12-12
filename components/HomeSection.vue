<script setup lang="ts">
const { locale } = useI18n()
const langPath = `${locale.value}`

const { data: home } = await useAsyncData(`home-${langPath}`, () =>
    queryCollection('content').path(`/sections/${langPath}/`).first()
)

useSeoMeta({
    title: home.value?.title.toString(),
    description: home.value?.description
})
</script>

<template>
    <div class="container">
        <ContentRenderer v-if="home" :value="home" />
    </div>
</template>

<style lang="css" scoped>
.container {
    display: flex;
    flex-direction: column;
    gap: var(--space-xl);
    padding: var(--space-xs);
    margin-block: var(--space-xxl);
    font-size: var(--font-size-lg);
}
</style>