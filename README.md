
# Farm2Table-Capstone

Farm2Table is an interactive agricultural sensor visualization web application developed for Oregon State University's OPEnS Lab.

The application allows users to select monitoring stations, explore sensor measurements, and visualize historical environmental data through interactive graphs.

Farm2Table is developed independently from Ear2Earth. The project reuses limited database querying concepts from Ear2Earth but does not inherit or extend its application codebase.

## Status

**Checkpoint 2: Active Development**

The application currently supports MongoDB integration, sensor discovery, historical data visualization, and cross-station graph comparison.

Additional features and production deployment improvements are being developed.

### Implemented Features

- MongoDB database integration.
- Station selection.
- Dynamic sensor discovery and selection.
- Latest sensor measurements.
- Interactive time-series charts using Plotly.
- Historical data retrieval and timeline selection.
- Device-level visualization of all available sensor graphs.
- Cross-station comparison with selectable, side-by-side graphs.
- Add and remove individual comparison graphs.
- Responsive graph comparison layout.
- PNG graph export.
- Backend API endpoints.
- Automated tests and GitHub Actions CI.

### Planned Features

- Interactive geographic map.
- Detailed station dashboards.
- Advanced graph comparison using shared axes.
- Additional sensor metadata visualization.
- CSV measurement data export.
- Performance optimization for large datasets.
- Further production deployment validation.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React, Vite |
| Data Visualization | Plotly.js, react-plotly.js |
| Backend | Node.js, Express |
| Database | MongoDB |
| Testing | Node.js built-in test runner |
| Linting | Oxlint |
| CI | GitHub Actions |
| Languages | JavaScript, JSX, HTML, CSS |

## Prerequisites

Before running Farm2Table locally, install:

- Node.js and npm
- Git
- A code editor such as Visual Studio Code
- Authorized access to the project MongoDB database

Database credentials must be obtained from an authorized project team member.

## Quickstart

### 1. Clone the Repository

```bash
git clone https://github.com/OPEnSLab-OSU/farm2table.git
cd farm2table
```

### 2. Install Dependencies

From the repository root:

```bash
npm install
```

### 3. Configure the Backend Environment

Create the backend environment file using the provided example:

On macOS or Linux:

```bash
cp backend/.env.example backend/.env
```

On Windows PowerShell:

```powershell
Copy-Item backend/.env.example backend/.env
```

Open `backend/.env` and provide the authorized MongoDB connection information.

Never commit this file to GitHub.

### 4. Run Automated Tests

Run the root test suite:

```bash
npm test
```

Run the backend test suite separately:

```bash
cd backend
npm test
cd ..
```

Expected result: all tests pass.

### 5. Verify the Frontend Build

From the repository root:

```bash
cd frontend
npm run build
cd ..
```

This verifies that the React application builds successfully.

### 6. Start the Application

From the repository root:

```bash
npm run dev
```

The development launcher starts the backend API and frontend development server.

Default local addresses:

- Backend API: http://localhost:3000
- Frontend: http://localhost:5173

Open the frontend URL in a browser.

Press `Ctrl+C` in the terminal to stop the development servers.

A valid MongoDB configuration is required to retrieve station and sensor data.

### Windows PowerShell Note

If PowerShell blocks `npm.ps1` because of execution policies, use:

```powershell
npm.cmd install
npm.cmd test
npm.cmd run dev
```

This avoids changing the system execution policy.

## Environment Variables

Backend environment variables are documented in `backend/.env.example`.

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `MONGODB_DB` | MongoDB database name |

The actual `backend/.env` file must remain private and must never be committed.

Database credentials must not be exposed to the frontend, documentation, logs, or public repositories.

## Project Structure

| Path | Description |
|---|---|
| `frontend/` | React and Vite frontend application |
| `frontend/src/components/` | Sensor menu, charts, and timeline selection |
| `frontend/src/App.jsx` | Main application interface and graph view selection |
| `frontend/src/components/SensorChart.jsx` | Individual sensor Plotly graphs |
| `frontend/src/components/DeviceCharts.jsx` | Device-level sensor graphs |
| `backend/` | Express API and backend configuration |
| `backend/src/db/` | MongoDB connections, queries, and data translation |
| `backend/src/routes/` | API route handlers |
| `backend/tests/` | Backend automated tests |
| `src/` | Shared utility code |
| `tests/` | Root-level automated tests |
| `data/` | Sample and simulated sensor datasets |
| `scripts/` | Local development tooling |
| `docs/` | Requirements, system design, risks, and RFCs |
| `.github/workflows/` | GitHub Actions CI configuration |

## Application Features

### Station and Sensor Selection

Users can select an available station and explore its connected sensors.

The application dynamically discovers sensor measurements from backend data rather than requiring a fixed sensor list.

### Single Sensor Graph

Users can select an individual sensor measurement and view its historical readings in an interactive Plotly graph.

Supported interactions include:

- Hovering over measurements.
- Zooming and panning.
- Selecting historical time ranges.
- Exporting graphs as PNG images.

### All Device Sensors

Users can select a station and display graphs for all available sensor measurements associated with that station.

This provides a broader view of the station's recorded environmental conditions.

### Compare Graphs

Users can select sensor measurements from different stations and display their graphs together.

The interface supports:

- Selecting stations and sensor measurements.
- Adding graphs to the comparison workspace.
- Removing individual graphs.
- Displaying graphs side by side in a two-column layout.
- Responsive layout adjustments for smaller screens.

Each graph currently has its own timeline selector.

Advanced comparisons using shared axes or multiple measurements in one plot are planned improvements.

## Data and Validation

Farm2Table retrieves sensor information through its backend API and MongoDB integration.

The project also uses sample and synthetic datasets for development and testing.

Synthetic readings are not equivalent to verified field measurements. Their timestamps, units, sensor calibration assumptions, and scientific accuracy require review before research use.

Sensitive database information must not be included in public sample datasets.

## Testing and Continuous Integration

The project uses automated tests and GitHub Actions.

Developers should run relevant tests and verify the frontend build before requesting review.

A passing CI run confirms only the checks configured in that workflow. Additional local testing may be necessary for backend, frontend, and MongoDB integration changes.

All code changes should follow the review procedures in `CONTRIBUTING.md`.

## Documentation

- [Requirements](docs/requirements.md)
- [System Design](docs/design.md)
- [Risk Register](docs/risks.md)
- [Contributing Guidelines](CONTRIBUTING.md)
- [AI Agent Guidelines](AGENTS.md)

Refer to these documents for detailed requirements, architectural decisions, project risks, and development policies.

## Contributing

All contributors should follow the guidelines in [CONTRIBUTING.md](CONTRIBUTING.md).

Changes should normally be developed on feature branches and submitted through pull requests for review before merging into `main`.

Before submitting changes:

1. Review the relevant project documentation.
2. Run applicable tests and build checks.
3. Verify that no credentials or sensitive information are included.
4. Keep commits focused on the intended changes.
5. Request review from an appropriate team member.
6. Confirm required CI checks pass.

Never commit database credentials, environment files, generated dependencies, or unrelated large datasets.

## Project Team

Developed by the Farm2Table capstone team at Oregon State University in collaboration with OPEnS Lab.

Repository: https://github.com/OPEnSLab-OSU/farm2table
