# Episode Ratings Heat Map

A web application that visualizes average episode ratings for TV shows as an interactive, color-coded heat map. Search for any TV show and instantly see how each season and episode scores, from standout moments to skippable ones.

## Features

- **TV show search** — Debounced autocomplete search powered by the TMDB API
- **Popular show on load** — Automatically loads the most popular show when you first visit
- **Show details** — Poster, title, years aired, original language, network, format (seasons/episodes), status, and overall rating
- **Interactive heat map** — A color-coded grid of seasons × episodes, with each cell shaded by its average rating
- **Flip view** — Toggle a switch to transpose the heat map, comparing episodes across seasons instead
- **Averages** — Per-season and per-episode average ratings displayed directly in the grid
- **Episode tooltips** — Hover any cell to see the episode name, season/episode number, and rating
- **TMDB links** — Click any cell to open the episode's page on The Movie Database
- **Legend** — Color scale explaining the rating bands at a glance
- **Info modal** — About, credits, and usage instructions

## Tech Stack

- [React 19](https://react.dev/) — UI framework
- [TypeScript](https://www.typescriptlang.org/) — Typed JavaScript
- [Vite](https://vite.dev/) — Build tool and dev server
- [Tailwind CSS 4](https://tailwindcss.com/) — Styling
- [Radix UI](https://www.radix-ui.com/) — Accessible primitives (dialog, switch, tooltip)
- [React Router](https://reactrouter.com/) — Client-side routing
- [Cloudflare Pages](https://pages.cloudflare.com/) — Deployment
> **Note:** This project was generated using DeepSeek-V4-Flash via [Cline](https://github.com/cline/cline).

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview

# Lint the codebase
npm run lint
```

## Deployment

This project is deployed to Cloudflare Pages using Wrangler. See [DEPLOYMENT.md](DEPLOYMENT.md) for the full deployment guide.

```bash
npm run deploy
```

## Data & Credits

- **Data** — All show, season, and episode data is provided by [The Movie Database (TMDB)](https://www.themoviedb.org/). This project uses the TMDB API but is not endorsed or certified by TMDB.
- **Inspiration** — Inspired by Jim Vallandingham's [SeriesHeat](https://vallandingham.me/seriesheat/#/).
- **Author** — Made by [Waldemar Hujo](https://github.com/mldwr).

## License

This project is licensed under the [MIT License](LICENSE).
