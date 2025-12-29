# 30 Seconds Game Cards

A Nuxt application for generating 30 Seconds game cards.

## Tech Stack

- [Nuxt 4](https://nuxt.com/) - Vue.js framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [shadcn-vue](https://www.shadcn-vue.com/) - Re-usable UI components

## Project Structure

```
thirty_seconds/
├── app/
│   ├── assets/css/          # Tailwind CSS styles
│   ├── components/          # Vue components
│   │   └── ui/              # shadcn-vue UI components
│   ├── composables/         # Vue composables
│   ├── core/                # Core business logic
│   │   ├── repositories/    # Data fetching layer
│   │   ├── services/        # Business logic layer
│   │   └── types/           # TypeScript types
│   ├── lib/                 # Utility functions
│   └── pages/               # Nuxt pages
├── public/                  # Static assets
├── nuxt.config.ts           # Nuxt configuration
└── components.json          # shadcn-vue configuration
```

## Data Source

The words are loaded from a Google Spreadsheet:
📊 [30 Seconds Words Spreadsheet](https://docs.google.com/spreadsheets/d/1fHdvYTKEaCtH967ycOGHxCo3dvhzl45F3SQrUbl1U50/edit)

## Setup

1. Clone the repository:

```bash
git clone git@github.com:sageliteoff/thirty_seconds.git
cd thirty_seconds
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Production

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Check out the [Nuxt deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
