# Agents file

## IGNORE THE CONTENTS OF THIS FILE FOR NOW!

<!--
This file contains instructions that help AI agents to better understand and ingest the project and context and should allow for better suggestions.
-->

## General context

- Supports multilanguage content;
- Deploys on Netlify as a static website;
- Mobile first has priority;

## Tech stack

- Uses `npm` commands;
- Using Nuxt4, Vue3;
- Uses @nuxt/content to manage content;
- Uses Typescript
- CSS Variables are in ./styles/main.css
- We use style blocks per component for styling and rely on the variables for consistency

### Other notable packages

- Use Pinia for state management if applicable;
- Use VueUse for standardized composition utilities;

### Coding style

- Uses Prettier and ESLint - all new code must follow these standards;
- Run `npm run lint` to check for linting errors;
- Use TypeScript with proper typing;
- Avoid typing as `any`;
- Prefer script setup notation;
- First `<script>` block, then `<template>` block, finally `<style>` block
  - Script block must be in `<script setup lang="ts">`;
  - Style block must be in `<style scoped lang="css">`;

#### Script block

- Rely on autoimports by Nuxt;
- Group features in code;

#### Template block

- Use PascalCase for custom vue components;

## Development environment tips

- Run `npm run dev` to start a development server;

## Git & PR Instructions

- Uses [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/#specification)
- Husky pre-commit hook runs linting automatically before each commit
- Husky commit-msg hook validates commit messages against conventional commits format
- Commit message format: `type(scope?): subject`
  - Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, etc.
  - Example: `feat: add user authentication` or `fix(auth): resolve token expiration`
- GitHub Actions automatically deletes branches after PR merge
