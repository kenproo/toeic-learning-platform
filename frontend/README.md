# TOEIC Master Frontend

React 19, TypeScript, Vite, TanStack Query and Zustand.

## Local development

1. Copy `.env.example` to `.env.local`.
2. Configure the backend URL and optional Google OAuth client ID.
3. Run `npm install`, then `npm run dev`.

## Production checks

Run `npm run check` before opening a pull request. This executes TypeScript
validation, linting and the optimized Vite build.

Authentication state is isolated behind `authSessionStorage`; API calls use the
shared Axios client with request IDs and single-flight refresh-token rotation.
Runtime values are read through `runtimeConfig`.
