<template>
    <div class="layout">
        <LanguagePicker class="lang" />
        <main>
            <div class="container">
                <NuxtPage />
            </div>
        </main>
        <SiteFooter />
        <StructuredDataLocalBusiness />
        <StructuredDataWebSite />
    </div>
</template>
<style lang="css" scoped>
.layout {
    display: grid;
    grid-template-rows: auto 1fr auto;
    min-height: 100vh;
    min-width: 300px;
}

.lang {
    position: fixed;
    top: 1rem;
    right: 1rem;
    z-index: 10;
}

header {
    grid-row: 1;
}

main {
    grid-row: 2;
    overflow-y: auto;
}

footer {
    grid-row: 3;
}

.container {
  margin: 0 auto;
  padding: 1rem;
  line-height: 1.6;
  font-family: system-ui, sans-serif;

  /* Mobile first */
  font-size: 1.1rem;
  max-width: 90ch; /* caps characters per line */
}

/* Tablet */
@media (min-width: 600px) {
  .container {
    font-size: 1.125rem;
    max-width: 70ch;
  }
}

/* Desktop */
@media (min-width: 900px) {
  .container {
    font-size: 1.2rem;
    max-width: 65ch;
  }
}
</style>