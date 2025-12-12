<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'
const { locales, setLocale, locale } = useI18n()
const currentLocale = computed(() => {
  return locales.value.find((loc) => loc.code === locale.value)
})
const filteredLocales = computed(() => locales.value.filter((locale) => locale.code !== currentLocale.value))

const isOpen = ref<boolean>(false)

const selectLanguage = (code: 'en' | 'nl') => {
  setLocale(code)
  isOpen.value = false
}

const target = useTemplateRef<HTMLElement>('target')
onClickOutside(target, () => {
  isOpen.value = false
});
</script>

<template>
  <div class="language-picker" ref="target">
    <button @click="isOpen = !isOpen" class="toggle">
      {{ currentLocale?.emoji }}
    </button>

    <div class="dropdown" :class="{ 'is-open': isOpen }">
      <button v-for="locale in filteredLocales" :key="locale" @click="selectLanguage(locale.code)" class="option"
        :class="{ active: locale.code === currentLocale?.code }">
        {{ `${locale.emoji} ${locale.name}` }}
      </button>
    </div>

  </div>
</template>

<style lang="css" scoped>
.toggle {
  background: none;
  border: none;
  cursor: pointer;
  font-size: var(--font-size-sm);
  border-radius: 100%;
  transition: background-color 0.3s ease;
  color: var(--text-color);
  background: #fff;
  border-radius: 100%;
  width: 50px;
  aspect-ratio: 1 / 1;
  padding: var(--space-sm);
}

.dropdown {
  position: absolute;
  top: -8px;
  right: 0;
  border-radius: var(--border-radius-md);
  box-shadow: var(--shadow-sm);
  display: none;
  flex-direction: column;
  padding: var(--space-sm);
  gap: var(--space-xs);
  min-width: 144px;
  background: #fff;
}

.is-open {
  display: flex;
}

.option {
  border-radius: var(--border-radius-sm);
  border: none;
  cursor: pointer;
  text-align: left;
  width: 100%;
  color: var(--text-color);
  padding: var(--space-sm) var(--space-md);
  background: var(--background);
}

.option.active {
  font-weight: bold;
  background-color: var(--color-primary);
  color: var(--light-text);
}

.option:hover {
  background-color: var(--color-accent);
}
</style>