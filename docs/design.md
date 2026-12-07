# Farm2Table — Technical Design

**Status:** Living document. Describes the code on `main` as of Repo Checkpoint 2 (fall week 10).
**Last updated:** 2026-12-06

## 1. Context

Farm2Table is a browser app for exploring sensor data from OPEnS Lab field stations. The intended navigation is **landscape → station → sensor → time series** (`docs/requirements.md`). Readings already live in a MongoDB database run by the partner's sensor team, the same data Ear2Earth reads. Farm2Table only reads that data. It never writes to the database or controls sensors.

```mermaid
flowchart LR
  user[Browser] -->|HTTPS| web[Web server on OPEnS Lab VPS]
  web -->|static files| spa[React + Vite app<br/>frontend/dist]
  web -->|/api/*| api[Express API<br/>backend/src/server.js]
  api -->|read-only queries| db[(Partner MongoDB<br/>one collection per station)]
  map[Station map FR1]:::planned -.-> api
  csv[CSV export FR7]:::planned -.-> api
  classDef planned stroke-dasharray: 5 5
```

Solid lines exist today. Dashed boxes are planned features with no code yet.

## 2. The system as it exists

The repository is an npm workspace with two packages, `backend` and `frontend`, plus root-level tests and sample data.

| Path | What it does |
|---|---|
| `package.json` | Workspace root (`backend`, `frontend`). `npm test` runs Node's test runner over every `*.test.js` file in the repository. `npm run dev` runs `scripts/dev.mjs`. |
| `scripts/dev.mjs` | Local launcher. Starts the backend, waits up to 30 s for `/api/health` to answer, then starts the Vite dev server. Ctrl+C, or either process exiting, stops both. |
| `backend/src/server.js` | Express 5 app. Connects to MongoDB and pings it before listening on `PORT` (default 3000); exits if the database is unreachable. Mounts `/api/health` and `/api/stations`, returns JSON 404s for unknown `/api` paths, and hides internal errors from the browser. Shuts down cleanly on SIGINT and SIGTERM. |
| `backend/src/routes/stations.js` | HTTP layer for stations: validates parameters, checks the station ID against the real collection list (cached 60 s), and picks status codes. No database code. |
| `backend/src/db/client.js` | One shared `MongoClient` built from `MONGODB_URI` and `MONGODB_DB`. Exports `connect`, `getDb`, `ping`, `close`. |
| `backend/src/db/stations.js` | MongoDB queries, adapted from Ear2Earth's `server.js`: list stations, date range, readings in a time window, latest N packets, latest value per sensor field, station metadata. Returns Farm2Table's model, never raw documents. |
| `backend/src/db/translate.js` | The only code that knows the raw document shape. Turns a raw packet into readings: discovers sensors, fixes Ear2Earth's unpadded timestamps, assigns display names and units, flags bad values. |
| `backend/tests/translate.test.js` | Contract tests for `translate.js` using raw documents shaped like real station packets. No database needed. |
| `frontend/src/App.jsx` | The single page. Three views: **Single Sensor**, **All Device Sensors**, and **Compare Graphs** (any sensor from any station, side by side). |
| `frontend/src/components/SensorMenu.jsx` | Lists a station's sensors grouped by device, from `/api/stations/:id/sensors`. |
| `frontend/src/components/SensorChart.jsx` | Plotly line chart for one sensor field. Reads the station's date range, then requests readings for the chosen window. Plots only `quality: 'ok'` values. |
| `frontend/src/components/DeviceCharts.jsx` | One Plotly chart per sensor field on a station, from a single unfiltered readings request. |
| `frontend/src/components/TimelineSelector.jsx` | Window picker: past hour, day, week, month, or all time. Windows are measured back from the station's **latest reading**, not from now. |
| `frontend/vite.config.js` | In development, proxies `/api` to `http://localhost:3000` so the app can call relative URLs. |
| `src/coordinates.js`, `tests/coordinates.test.js` | `isValidCoordinate(lat, lon)`, a helper kept from the CI scaffold for the planned map. Not yet used by the app. |
| `data/` | Sample datasets: AgriMet CRVO weather (October 2026, first week), simulated soil moisture, and Roundhouse templates and generated data. Used by `tests/mock-data.test.js`, not by the running app. |
| `.github/workflows/ci.yml` | "Farm2Table CI": on every pull request to `main` and every push to `main`, installs dependencies on Node 22 and runs `npm test`. |
| `backend/.env.example` | Template for `MONGODB_URI` and `MONGODB_DB`. The real `backend/.env` is git-ignored. |
| `docs/rfcs/` | Six design proposals, including Ear2Earth retooling, frontend framework, schema isolation, downsampling, CI strategy, and sensor data storage. |

## 3. Interfaces and contracts

All endpoints are `GET`, return JSON, and need no authentication. `:id` must be an existing collection name, or the API returns `404 {"error":"Unknown station"}`. Errors are always `{"error": "<message>"}`.

| Endpoint | Parameters | Success response | Errors |
|---|---|---|---|
| `/api/health` | — | `{"status":"ok"}` | `503 {"status":"db_unreachable"}` |
| `/api/stations` | — | `["StationA", "StationB", …]`, sorted, without `system.*` collections | — |
| `/api/stations/:id/range` | — | `{"start": ISO, "end": ISO}` of the earliest and latest parseable `time_utc`, or `null` if the station has no readings | 404 unknown station |
| `/api/stations/:id/sensors` | — | Array of **sensor summaries** (section 4), one per sensor field, sorted by sensor then variable | 404 unknown station |
| `/api/stations/:id/metadata` | — | **Station metadata** (section 4) | 404 unknown station, or no metadata document |
| `/api/stations/:id/readings` | `latest=N` (1–5000), **or** `start` and `end` as ISO dates (start inclusive, end exclusive, at most 366 days). Optional `sensor=<raw key>` limits the result to one sensor. | Array of **readings** (section 4), oldest first | 400 bad or missing parameters, `end <= start`, or a range over one year; 404 unknown station or a sensor the station does not have |

Any other `/api` path returns `404 {"error":"Not found"}`. An unexpected server error returns `500 {"error":"Internal server error"}`, and the details go only to the server log.

## 4. Data model

### Raw documents (partner's MongoDB, read-only)

- **Each collection is one station.** The station ID is the collection name.
- **Each document is one packet** sent by the station. `Timestamp.time_utc` holds the measurement time as a string, sometimes with unpadded hours (`T9:34:48`).
- **Each sensor is a top-level object** keyed by its raw name, such as `SHT31_7`, `SEN55`, `MS5803_118`, or `DFR_MultiGasSensor_0`. Its fields map a measurement name to a value, for example `{"Temperature_C": 21.4, "Humidity_%RH": 40.1}`.
- **Some top-level keys are not sensors:** `_id`, `Type`/`type`, `Timestamp`, `Packet`, `WiFi`, `LTE`, `LoRa`, `Bringup`. They are excluded from sensor discovery, and the radio and device fields are never sent to the browser.
- **A metadata document** has `Type` or `type` equal to `"metadata"`, with `deployment_date`, `latitude`, `longitude`, and `owner`.

No sensor list is hard-coded, so a sensor added to any station appears in the app automatically.

### Farm2Table model (what the API returns)

**Reading**: one value from one sensor field in one packet.

| Field | Example | Notes |
|---|---|---|
| `stationId` | `"Deploy_Test_8"` | Collection name |
| `sensor` | `"MS5803_118"` | Raw key, unique on the station |
| `sensorName` | `"Atmospheric"` | Display name (exact-key table, then model table, then gas field for DFR boards, else the raw key) |
| `model` | `"MS5803"` | Raw key with any trailing `_<n>` instance number removed |
| `variable` | `"Pressure"` | Field name with the unit removed |
| `field` | `"Pressure_mbar"` | Original raw field name |
| `value` | `1013.2` or `null` | `null` unless `quality` is `ok` |
| `unit` | `"mbar"` or `null` | From the known-fields table, or a recognised unit suffix such as `_C`, `(C)`, or `_m_s` |
| `unitSource` | `"table"` \| `"name"` \| `"none"` | Shows which fields still need a table entry |
| `timestamp` | `"2026-10-08T09:34:48.000Z"` | UTC ISO string from `time_utc`; packets without a parseable time are dropped |
| `quality` | `"ok"` \| `"missing"` \| `"invalid"` \| `"out_of_range"` | `out_of_range` catches sensor error codes, such as an index over 500 |

**Sensor summary**: `sensor`, `sensorName`, `model`, `variable`, `field`, `unit`, `lastSeen` (ISO timestamp), `lastValue`, `lastQuality`. There is one summary per sensor field, built in MongoDB from the newest value of each field across the station's whole history.

**Station metadata**: `stationId`, `deploymentDate`, `latitude` and `longitude` (numbers, or `null` if missing or invalid), `owner`.

## 5. Deployment

**Production target:** 

| Environment | Branch | URL | How it updates |
|---|---|---|---|
| Production | `main` |  [production URL](https://farm2table.dev/) | The server pulls `main` after every push, rebuilds, and restarts |
| Staging | `dev` |  [staging URL](https://dev.farm2table.dev/) | The server pulls `dev` after every push, rebuilds, and restarts |
| Local | any | `http://localhost:5173` (API on 3000) | `npm run dev` |

**What a deploy does on the server:**

1. Pulls the branch.
2. Runs `npm install`.
3. Builds the frontend into `frontend/dist`.
4. Restarts the backend with that environment's `backend/.env`.


**Path of a change:**

1. Feature branch.
2. Pull request into `dev`, reviewed by a teammate. CI does not run here yet, because `ci.yml` only triggers on pull requests into `main`.
3. Automatic deploy to staging, where the change is checked.
4. Pull request from `dev` into `main`. CI must pass and a teammate must review it.
5. Automatic deploy to production.
6. Check that `/api/health` returns `{"status":"ok"}` on production.

Changes to deployment, the database connection, or the API contract in section 3 need review from the Deployment Owner (see `CONTRIBUTING.md`).

**Secrets:** `MONGODB_URI` and `MONGODB_DB` live only in `backend/.env` on each server, never in Git.

**Rollback:**

1. Revert the bad merge on `main` with `git revert -m 1 <merge-commit>` and open a pull request for the revert.
2. Merge it. The server pulls and redeploys the previous working code.
3. If `main` cannot be fixed quickly, the Deployment Owner checks out the last good commit on the VPS, rebuilds, and restarts. They then open an issue naming that commit.

The app never writes to MongoDB, so no rollback ever involves the data.
