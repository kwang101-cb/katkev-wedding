# Wedding Website (React + TypeScript + Vite)

This is a single-page wedding website you can customize via a simple config.

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Run locally:

```bash
npm run dev
```

Then open the local URL printed in the terminal.

## Customize theme, text, and images

Edit `src/siteConfig.ts`:

- `theme.backgroundColor`, `theme.textColor`, `theme.accentColor`
- `images.hero`: put a file like `public/hero.jpg` and set `"/hero.jpg"`
- `images.gallery`: array of image paths in `public/`
- `content`: title, names, date, location, welcome message

## Add new pages

The router supports friendly paths (e.g. `/details`, `/rsvp`, `/travel`).

- For quick placeholders, these paths render a generic page.
- To build a custom page, add a React component in `src/pages/` and add a `<Route>` in `src/App.tsx`.

## Build

```bash
npm run build
```

The static site is output to `dist/`.

## Deploy to AWS S3 + CloudFront

1. Create an S3 bucket (e.g. `my-wedding-site`) configured for static website hosting.
2. Upload the contents of `dist/` to the bucket. Typical CLI flow:

```bash
aws s3 sync dist/ s3://my-wedding-site --delete
```

3. (Recommended) Put CloudFront in front of S3 for HTTPS and caching.
   - Set the origin to your S3 website endpoint.
   - Default root object: `index.html`.
   - Error responses: map 404/403 to `/index.html` with 200 to support SPA routing.

Alternatively, you can host on AWS Amplify Hosting and point it at this repo.


This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
