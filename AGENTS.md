
# AGENTS.md

Context and instructions for AI coding tools working on Farm2Table.

This file provides AI-specific guidance. For detailed project requirements, architecture, setup, risks, and contribution rules, refer to the existing project documentation.

## Project Overview

Farm2Table is an interactive agricultural sensor visualization web application developed for Oregon State University's OPEnS Lab.

The application allows users to explore sensor readings from different stations and visualize environmental conditions over time.

Farm2Table is developed independently from Ear2Earth, although some database querying concepts are used as references.

## Project Documentation

Use these files as the source of truth:

- [Requirements](docs/requirements.md) — Functional requirements and acceptance criteria.
- [Design](docs/design.md) — Architecture, data models, interfaces, and deployment.
- [Risks](docs/risks.md) — Technical and project risks.
- [README](README.md) — Installation, configuration, and local development.
- [Contributing](CONTRIBUTING.md) — Code style, testing, pull requests, and reviews.

Do not duplicate these documents in this file.

## Technology Stack

The current implementation uses:

- Frontend: React 19 with Vite 8
- Visualization: Plotly.js and react-plotly.js
- Backend: Node.js 22 with Express 5
- Database: MongoDB using the official Node.js driver
- Testing: Node.js built-in test runner
- Frontend linting: Oxlint
- CI: GitHub Actions
- Languages: JavaScript, JSX, HTML, and CSS

Refer to package.json files for exact dependency versions.

## Repository Structure

- frontend/ — React interface and sensor visualizations
- frontend/src/components/ — Sensor menu, timeline selector, and graph components
- backend/src/server.js — Express server and API setup
- backend/src/routes/ — HTTP routes
- backend/src/db/ — MongoDB connection, queries, and data translation
- backend/tests/ — Backend tests
- scripts/dev.mjs — Local development launcher
- data/ — Sample and simulated sensor datasets
- docs/ — Requirements, design, risks, RFCs, and sprint documentation
- .github/workflows/ — GitHub Actions configuration

## Current Application Features

The repository currently includes:

- Station selection and sensor discovery
- Retrieval of sensor readings through backend APIs
- Interactive Plotly time-series graphs
- Timeline selection for historical readings
- Device-level visualization of multiple sensors
- Cross-station graph comparison
- Responsive comparison layout
- PNG export through Plotly

Additional planned features should not be described as implemented unless they exist in the repository.

## Development Commands

Install dependencies:

```bash
npm install
```

Start the frontend and backend together:

```bash
npm run dev
```

Run root tests:

```bash
npm test
```

Run backend tests:

```bash
npm --workspace backend test
```

Build the frontend:

```bash
npm --workspace frontend run build
```

Run frontend linting:

```bash
npm --workspace frontend run lint
```

The backend requires environment variables documented in backend/.env.example.

Never commit a real .env file.

## AI Development Guidelines

AI tools may assist with code generation, debugging, documentation, testing, and technical research.

However, all AI-generated changes must be reviewed and verified by a team member before merging.

When modifying the application:

1. Read the relevant project documentation and existing implementation first.
2. Make focused changes that follow the current architecture.
3. Reuse existing components and backend functions when possible.
4. Avoid unnecessary dependencies or unrelated changes.
5. Preserve existing API contracts and sensor field names unless a coordinated schema change is approved.
6. Add or update tests when changing functionality.
7. Run relevant tests and builds before opening a pull request.
8. Clearly communicate assumptions, limitations, and unresolved issues.

Do not claim that code was tested, deployed, or reviewed unless that actually happened.

## Data and Scientific Accuracy

Farm2Table uses agricultural sensor data, including temperature, moisture, weather conditions, and related measurements.

AI-generated or simulated datasets must be clearly identified as synthetic.

Historical weather reanalysis data must not be described as direct measurements from the project site.

Sensor values, units, timestamps, and calibration assumptions should be checked against the expected data format.

Scientific accuracy must not be assumed simply because generated data has valid JSON or produces reasonable-looking graphs.

## Security and Confidentiality

- Never commit database connection strings, credentials, API keys, or access tokens.
- Keep real credentials in local environment variables or approved secure storage.
- Do not expose private MongoDB data to external AI services without authorization.
- Use sample or sanitized data when working with AI tools.
- Do not log or include secrets in prompts, code examples, screenshots, or pull requests.
- Follow the team's security and confidentiality policies in CONTRIBUTING.md and the Team Charter.

## Collaboration and Review

All changes should follow the contribution process in CONTRIBUTING.md.

AI-generated changes must receive the same testing and human review as manually written code.

Record significant technical decisions in docs/rfcs/ when appropriate.

If a task requires changing an API contract, database schema, deployment configuration, or sensitive data handling, coordinate with the relevant team members before implementation.

## AI Tool Configuration

AGENTS.md is the central AI context file for this repository.

Other AI tool instruction files, such as CLAUDE.md, should reference AGENTS.md instead of duplicating its contents.

Keep this file updated as the architecture and development practices evolve.
