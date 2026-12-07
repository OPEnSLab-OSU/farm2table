# Farm2Table-Capstone
Farm2Table is a new application developed independently from
Ear2Earth. The project reuses limited database query logic
from Ear2Earth to retrieve agricultural sensor data, but does
not inherit or extend the Ear2Earth application codebase.

## Status
Checkpoint 2: Active Development

### Implemented Features

- MongoDB database integration.
- Station selection.
- Dynamic sensor discovery and selection.
- Latest sensor measurements.
- Interactive time-series charts using Plotly.
- Historical data retrieval and timeline selection.
- Device-level visualization of all available sensor graphs.
- Cross-station comparison with selectable, side-by-side graphs.
- PNG graph export.
- Backend API endpoints.
- Automated tests and GitHub Actions CI.

### Planned Features

- Interactive geographic map.
- Detailed station dashboards.
- Advanced graph comparison with multiple sensor readings on shared axes.
- Additional sensor metadata visualization.
- CSV measurement data export.
- Performance optimization for large datasets.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite |
| Data Visualization | Plotly.js |
| Backend | Node.js, Express |
| Database | MongoDB |
| Testing | Node.js Test Runner |
| Linting | Oxlint |
| CI | GitHub Actions |

## Prerequisites
- Node.js
- Git
- npm
- Authorized access to the MongoDB database
  
## Quickstart
1. Clone the repository and enter it:
```bash
   git clone <REPO-URL>
   cd Farm2Table-Capstone
```
 
2. Install dependencies:
```bash
   npm install
```
 
3. Create the backend environment file:
```bash
   cp backend/.env.example backend/.env
```
 
   Then fill in the values. You need real MongoDB values to run the app; ask a team member if needed.
 
4. Run the tests to confirm the scaffold works:
```bash
   npm test
```
 
   Expected result: all tests pass.

5. Start the backend and frontend together:
```bash
   npm run dev
```

   This starts the API on http://localhost:3000, waits until it responds, then starts the frontend on http://localhost:5173. Open the frontend URL in your browser. Press Ctrl+C to stop both. This step needs real MongoDB values in `backend/.env`.

## Environment variables
 
Environment variables are defined in
`backend/.env.example`.

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `MONGODB_DB` | MongoDB database name |

The actual `backend/.env` file is excluded from
version control and must never be committed.

Database credentials must not be shared publicly or
exposed to the frontend.

## Project structure

| Path | Contents |
|---|---|
| `frontend/` | React and Vite frontend application |
| `frontend/src/components/` | Sensor menu, charts, and timeline selector |
| `backend/` | Express API and backend configuration |
| `backend/src/db/` | MongoDB connection, queries, and data translation |
| `backend/src/routes/` | API route handlers |
| `backend/tests/` | Backend unit tests |
| `src/` | Shared utility code |
| `tests/` | Automated tests for utility code and sample data |
| `data/` | Sample and synthetic sensor datasets |
| `scripts/` | Local development tooling |
| `docs/` | Project documentation, RFCs, and sprint notes |
| `.github/workflows/` | GitHub Actions CI configuration |
 
## Documentation

- [Requirements](docs/requirements.md)
- [System Design](docs/design.md)
- [Risk Register](docs/risks.md)
- [Contributing Guidelines](CONTRIBUTING.md)
- [AI Agent Guidelines](AGENTS.md)

## Contributing

All contributors should follow the development and
review guidelines described in CONTRIBUTING.md.

Changes should be submitted through pull requests
and reviewed before merging into main.

Never commit database credentials, environment files,
or generated dependencies.
