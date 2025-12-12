<script setup lang="ts">
// https://swiperjs.com/vue
import { useWindowSize } from '@vueuse/core'
const swipeContainer = ref(null)

const { locale } = useI18n()
const key = `${locale.value}/services-overview`

const { data: services } = await useAsyncData(key, () =>
    queryCollection('services')
        .select()
        .where('locale', '=', locale.value)
        .order('order', 'ASC')
        .all()
)

const { width } = useWindowSize()

const slidesPerView = computed(() => {
    if (width.value < 570) return 1.25;
    if (width.value < 768) return 2.25;
    return 2.4;
});

useSwiper(swipeContainer, {
    slidesPerView: slidesPerView.value,
    spaceBetween: 32,
    breakpoints: {
        570: {
            slidesPerView: 1.25,
        },
        600: {
            slidesPerView: 2.25,
        },
        1024: {
            slidesPerView: 2.4,
        },
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    }
})
</script>

<template>
    <div v-if="services?.length" class="services">
        <swiper-container ref="swipeContainer">
            <swiper-slide v-for="service in services" :key="service.id">
                <article class="service">
                    <header>
                        <span class="icon">{{ service.icon }}</span>
                        <h1>{{ service.title }}</h1>
                    </header>
                    <div class="service-content">
                        <p>{{ service.description }}</p>
                    </div>
                </article>
            </swiper-slide>
        </swiper-container>
    </div>
</template>

<style lang="css">
:root {
    --swiper-theme-color: var(--accent);
    --swiper-navigation-color: var(--accent);
}

.swiper-button-next,
.swiper-button-prev {
    color: var(--accent) !important;
}
</style>

<style lang="css" scoped>

.service {
    margin: 1rem;
    padding: 1rem;
    border: 1px solid var(--accent);
    border-radius: 1rem;
    background: oklch(0.97 0.03 165);
    text-align: center;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    padding-block-end: 2rem;
    min-height: 320px;
    box-shadow: var(--shadow-lg);
}

header {
    min-height: 64px;
}

header h1 {
    color: var(--primary);
    font-size: 1rem;
    margin: 0.5rem 0;
}

.service-content {
    flex-grow: 1;
    align-content: center;
}
</style>
