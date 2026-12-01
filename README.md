# rodriaum.com

This repository contains the source code for my personal website, which will be published and associated with my domain **[rodriaum.com](https://rodriaum.com)**.

The website serves as my personal presence on the web. It is the place where visitors will be able to learn more about me, explore my work, and find links to my projects and online profiles.

## Project

- **Domain:** [rodriaum.com](https://rodriaum.com)
- **Repository:** [rodriaum/me](https://github.com/rodriaum/me)
- **Purpose:** Personal website

## Tech Stack

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)

## Development

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the website for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Adding Components

To add shadcn/ui components, run:

```bash
npx shadcn@latest add button
```

Components are added to the `src/components` directory.

Import components in your application as follows:

```tsx
import { Button } from "@/components/ui/button"
```

## Deployment

The production website is intended to be hosted at **[rodriaum.com](https://rodriaum.com)**. This repository is the source of truth for the website's code.

## License

This project is licensed under the [MIT License](LICENSE).
