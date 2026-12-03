# IS 117-005 AI Career Research Portfolio

A VitePress research portfolio exploring new job titles, job descriptions, and career options in fast-growing areas of artificial intelligence and technology.

## Live site

**GitHub Pages:** https://jo373-droid.github.io/is117005-ai-career-research/

**OFFTRAIL T-shirt store prototype:** https://jo373-droid.github.io/is117005-ai-career-research/tshirt-store/

**Direct link to the plain white T-shirt store Plan:** https://jo373-droid.github.io/is117005-ai-career-research/plan#plain-white-t-shirt-store-plan

## Topics

- AI and machine-learning specialists
- Data scientists
- AI product managers
- AI governance analysts
- AI security engineers
- Skills, responsibilities, and career entry routes
- A dated NY / NJ job posting sample from internships through senior roles

## Local development

Run the documentation site:

```sh
npm install
npm run dev
```

Run the OFFTRAIL store prototype:

```sh
cd tshirt-store
npm install
npm run dev
```

The store uses a demo-only checkout. It does not take payments or collect customer details. Product specifications and prices are sample data that must be verified before any real sale.

## Publishing

The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the VitePress site and the React storefront, then deploys both to GitHub Pages on pushes to `main`.

## Research standards

The site distinguishes government employment projections, employer survey expectations, and job-posting evidence. Each finding should be interpreted in its geography and timeframe. See the [research overview](docs/research/index.md) and [NY / NJ job market snapshot](docs/research/job-market-snapshot.md) for sources, role examples, and method.
