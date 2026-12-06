# Country Explorer

**Live demo:** https://maharrambayramov.github.io/countryapi/

A React app that lists every country with its flag, population, region and capital. You can search by name and open a detail page for each country.

**Tech:** React 18, React Router (HashRouter), Ant Design, Axios. Deployed to GitHub Pages with `npm run deploy` (gh-pages package).

## Run locally
```bash
npm install
npm start

# publish a new version to GitHub Pages
npm run deploy
```

## Data
The app first used the `restcountries.com` v3.1 API, which has since been shut down. Country data now ships with the app in `public/countries.json`. It was built from [mledoze/countries](https://github.com/mledoze/countries) (ODbL) plus population figures from [apilayer/restcountries](https://github.com/apilayer/restcountries) (MPL-2.0), so the population numbers are approximate. Flags come from [flagcdn.com](https://flagcdn.com).
