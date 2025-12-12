<script setup lang="ts">
import { ref } from 'vue';
const { t, locale } = useI18n()

const route = useRoute();
const sent = ref<boolean>(route.query.sent === 'true');

const name = ref<string>('');
const email = ref<string>('');
const url = ref<string>('');
const submitted = ref<boolean>(sent.value || false);

const handleSubmit = async (event: Event): Promise<boolean> => {
    event.preventDefault();

    const myForm = event.target as HTMLFormElement;
    const formData = new FormData(myForm) as FormData;

    try {
        const result = (await fetch(`/contact-initial-form.html`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            // @ts-expect-error body is not a FormData object
            body: new URLSearchParams(formData).toString(),
        }))

        if (result) {
            return true
        }
        return false
    } catch (error) {
        console.error('error caught:', error)
        return false
    } finally {
        const router = useRouter();
        router.replace({ hash: '#lets-talk', query: { sent: 'true' } });
        submitted.value = true;
    }
};
</script>

<template>
    <ClientOnly>
        <article class="card static">
            <form name="contact-initial" method="POST" @submit.prevent="handleSubmit">
                <!-- eslint-disable-next-line vue/html-self-closing -->
                <input type="hidden" name="form-name" value="contact-initial" />

                <p class="begone">
                    <label for="bot-field">
                        Don't forget this field!:
                    </label>
                    <!-- eslint-disable-next-line vue/html-self-closing -->
                    <input id="bot-field" name="bot-field" />
                </p>

                <h1>{{ t('forms.contact.title') }}</h1>

                <p>{{ t('forms.contact.description') }}</p>

                <div class="form-group input">
                    <label for="name">{{ `${t('forms.contact.enter')} ${t('forms.contact.namePlaceholder')}` }}</label>
                    <!-- eslint-disable-next-line vue/html-self-closing -->
                    <input id="name" v-model="name" type="text" name="name" required :disabled="sent"
                        :placeholder="t('forms.contact.namePlaceholder')">
                </div>

                <div class="form-group input">
                    <label for="email">{{ `${t('forms.contact.enter')} ${t('forms.contact.emailPlaceholder')}`
                        }}</label>
                    <!-- eslint-disable-next-line vue/html-self-closing -->
                    <input id="email" v-model="email" type="email" name="email" required :disabled="sent"
                        :placeholder="t('forms.contact.emailPlaceholder')">
                </div>

                <div class="form-group input">
                    <label for="url">{{ `${t('forms.contact.enter')} ${t('forms.contact.urlPlaceholder')}` }}</label>
                    <!-- eslint-disable-next-line vue/html-self-closing -->
                    <input id="url" v-model="url" type="url" name="url" :disabled="sent"
                        :placeholder="t('forms.contact.urlPlaceholder')">
                </div>

                <!-- eslint-disable-next-line vue/html-self-closing -->
                <input type="hidden" name="locale" :value="locale" />

                <button type="submit" class="button" :disabled="sent">{{ t('forms.contact.submitButton') }}</button>
            </form>
            <div class="feedback" :class="{ 'visually-hidden': !submitted }">
                <div class="icon">✉️</div>
                {{ t('forms.contact.successMessage') }}
            </div>
        </article>
    </ClientOnly>
</template>

<style lang="css" scoped>
.begone {
    position: absolute;
    left: -9999px;
    height: 0rem;
    width: 0rem;
    overflow: hidden;
    opacity: 0;
    pointer-events: none;
}

.visually-hidden {
    position: absolute;
    left: -9999px;
    height: 0rem;
    width: 0rem;
    overflow: hidden;
    opacity: 0;
    pointer-events: none;
}

.card {
    width: clamp(300px, 100%, 540px);
    margin-block: 2rem 4rem;
    margin-inline: auto;
    position: relative;
    border: 1px solid var(--accent);
    border-radius: var(--border-radius-lg);
    padding: var(--space-xl) var(--space-xl) var(--space-xxl);
    background: var(--color-background);
    box-shadow: var(--shadow-lg);
}

.form-group.input {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    align-content: center;
    margin-block: var(--space-lg);
}

@media (min-width: 500px) {

    .card {
        width: clamp(300px, 80%, 540px);
    }
}


@media (min-width: 600px) {

    .form-group.input {
        flex-direction: row;
        align-items: center;
    }
}

.form-group.input input {
    width: 100%;
    padding: var(--space-md);
    border: 1px solid var(--neutral);
    border-radius: var(--border-radius-md);
    font-family: var(--font-family-primary);
    font-size: var(--font-size-base);
    color: var(--color-text);
    background: var(--color-background);
    transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}

.form-group.input input::placeholder {
    text-transform: capitalize;
}

.form-group.input input:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px oklch(0.60 0.13 190 / 0.1);
}

.form-group.input input:disabled {
    background-color: oklch(0.95 0.01 180);
    color: var(--neutral);
    cursor: not-allowed;
}

.form-group.input label {
    width: clamp(100px, 80%, 200px);
    font-weight: 500;
    color: var(--color-text);
    font-size: var(--font-size-sm);
    letter-spacing: 0.5px;
}

.form-group.checkbox {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-content: center;
    align-items: flex-start;
    margin-block: var(--space-lg);
    gap: var(--space-md);
    font-weight: normal;
}

.form-group.checkbox label {
    display: inline-block;
    font-weight: normal;
}

.form-group.checkbox input[type=checkbox] {
    display: inline-block;
    width: auto;
    width: 3rem;
    margin-block-start: var(--space-md);
}

.button {
    width: clamp(100px, 80%, 280px);
    display: block;
    margin-inline: auto;
    padding: var(--space-md) var(--space-xl);
    background-color: var(--sea-green);
    color: var(--color-white);
    border: none;
    border-radius: var(--border-radius-md);
    font-family: var(--font-family-primary);
    font-size: var(--font-size-base);
    font-weight: 500;
    cursor: pointer;
    transition: all var(--transition-fast);
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.button:hover:not(:disabled) {
    background: var(--color-accent);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
}

.button:active:not(:disabled) {
    transform: translateY(0);
}

.button:disabled {
    background-color: var(--neutral);
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
}

button[type=submit] {
    width: clamp(100px, 80%, 280px);
    display: block;
    margin-inline: auto;
}

form:invalid button[type=submit] {
    background-color: var(--neutral);
    cursor: not-allowed;
}

.feedback {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    padding: var(--space-xl);
    border-radius: var(--border-radius-lg);
    height: 100%;
    text-align: center;
    background: var(--color-background);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: var(--font-size-lg);
    color: var(--color-text);
}

.feedback .icon {
    font-size: 3rem;
    margin-bottom: var(--space-md);
}

/* Animation for feedback */
.feedback:not(.visually-hidden) {
    animation: fadeIn 0.3s ease-in-out;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}
</style>