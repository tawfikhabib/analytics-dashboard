# analytics-dashboard

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```
## Analytics Dashboard

A modern analytics dashboard built with Vue 3, Vite, Pinia, and Chart.js.

## Features
- KPI cards, line and bar charts, and data table
- Filter by date range and category
- Mock data for local development
- Modular component structure

## Tech Stack
- [Vue 3](https://vuejs.org/)
- [Vite](https://vitejs.dev/)
- [Pinia](https://pinia.vuejs.org/)
- [Chart.js](https://www.chartjs.org/) & [vue-chartjs](https://vue-chartjs.org/)

## Getting Started

### Prerequisites
- Node.js >= 16
- npm >= 8

### Install dependencies
```bash
npm install
```

### Run the development server
```bash
npm run dev
```

### Lint code
```bash
npm run lint
```

### Run tests
```bash
npm test
```

### Build for production
```bash
npm run build
```

## Environment Variables
- To use mock data, leave `VITE_API_BASE_URL` unset.
- To use a real API, set `VITE_API_BASE_URL` in a `.env` file:
	```env
	VITE_API_BASE_URL=https://your-api.example.com
	```

## Project Structure
```
src/
	components/      # Vue components (KpiCard, LineChart, etc.)
	views/           # Page views (DashboardView)
	stores/          # Pinia stores
	services/        # API logic
	mocks/           # Mock data
	App.vue          # App shell
	main.js          # Entry point
```

## License
MIT

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
