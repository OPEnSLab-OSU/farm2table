# Farm2Table — Requirements

**Project:** Farm2Table — Interactive IoT WebApp for Agriculture and Education\
**Status:** Active Development - Repo Checkpoint 2\
**Last Updated:** 2026-12-06

## 1. Problem Statement

Agricultural and environmental research sites collect large amounts of sensor data, including soil moisture, rainfall, temperature, solar radiation, and wind measurements.

Although this data is available, exploring relationships between sensors, locations, and time can be difficult, especially for non-technical users.

Farm2Table aims to provide an interactive web application where users can navigate a landscape, select sensor stations, view current conditions, analyze historical measurements, and compare environmental variables.

The intended navigation flow is:

**Landscape → Station → Sensor → Time Series**

Farm2Table is developed as an independent web application. The existing Ear2Earth project serves as a reference for understanding sensor data retrieval and visualization, with Farm2Table focusing on geographic exploration and agricultural education.

## 2. Functional Requirements

### FR1 — Interactive Map

- Display sensor stations on an interactive geographic map.
- Allow users to select a station to view its information.
- Support navigation between geographic and station views.

**Acceptance Criteria:**
- Selecting a station displays its identity and available
  sensors.
- Users can return to the map and select another station.

### FR2 — Station Dashboard (FOV 1)

- Display current or most recent measurements for a
  selected station.
- Show available environmental variables such as
  temperature, humidity, rainfall, and soil moisture.
- Display the last communication time and sensor status.

**Acceptance Criteria:**
- Users can inspect the latest available measurements.
- Missing or unavailable measurements are clearly identified.

### FR3 — Spatial Data Exploration (FOV 2)

- Allow users to select an environmental variable.
- Display its measurements across available stations.
- Support comparison between geographic locations.

**Acceptance Criteria:**
- Users can select a variable and see measurements from
  stations where that variable is available.
- Stations without the selected variable are not shown as
  having valid measurements.

**Potential Enhancement:**
- Heatmap visualization for spatial differences.

### FR4 — Time-Series Visualization (FOV 3)

- Display interactive charts of historical sensor data.
- Support common date ranges such as 24 hours, 7 days,
  30 days, and custom dates.
- Allow users to zoom, pan, and inspect measurements.
- Support comparison between environmental variables.

**Acceptance Criteria:**
- Selecting a date range updates the displayed measurements.
- Users can inspect individual readings and timestamps.
- Charts handle missing measurements without displaying
  misleading continuous data.

### FR5 — Sensor Metadata

- Display sensor type, measurement unit, and deployment
  information when available.
- Support stations with different sensor configurations.
- Show soil moisture and temperature measurements at
  different depths when available.

**Acceptance Criteria:**
- Users can identify the sensors installed at a station.
- Sensor depth and measurement units are displayed
  where this metadata exists.

### FR6 — Data Comparison

- Support comparing measurements from multiple stations
  or multiple environmental variables.
- Preserve units and timestamps when comparing data.
- Allow comparisons such as rainfall versus soil moisture.

**Acceptance Criteria:**
- Users can compare at least two selected data series.
- Different measurement units are clearly labeled.

### FR7 — Data Export

- Allow users to export selected sensor measurements
  to CSV or another common format.

**Acceptance Criteria:**
- Exported files contain the selected measurements,
  timestamps, and relevant variable information.
- Exported values match the data used in the visualization.

## 3. Non-Functional Requirements

### Usability
- The application should be understandable to both
  technical and non-technical users.
- Navigation should remain consistent between map,
  station, and chart views.

### Responsiveness
- The interface should support desktop, tablet, and
  mobile browsers.
- Visualizations should resize with the browser window.

### Data Quality
- Missing, stale, or unavailable measurements must be
  clearly communicated.
- Timestamps and measurement units must be consistent.

### Reliability
- The application should handle unavailable sensor data
  or backend errors without crashing the entire interface.

### Security
- Database credentials and secrets must not be exposed
  in frontend code or committed to GitHub.
- Database access should occur through controlled
  backend services.

### Maintainability
- The system should use modular, documented components.
- Reusable Ear2Earth functionality should be evaluated
  before being rewritten.

## 4. Constraints

- The application has read-only access to the partner's MongoDB database.
- Farm2Table builds on the existing Ear2Earth project.
- The project depends on access to environmental sensor
  data and metadata provided by the partner.
- Available sensors and measurements may differ
  between stations.
- The production environment is expected to use the
  OPEnS Lab infrastructure supported by Sarvesh.
- The final application framework has not yet been
  confirmed by the team.
- Database credentials must remain confidential and must not
  be exposed to the frontend or committed to GitHub.
- The project must fit the CS46X capstone schedule.
  
## 5. Success Metrics

The initial application will be considered successful
when users can:

1. Navigate an interactive map of sensor stations.
2. Select a station and inspect available measurements.
3. View historical measurements over a chosen date range.
4. Compare environmental measurements across variables
   or locations.
5. Export selected sensor data.
6. Understand when data is unavailable or outdated.

Performance and usability targets will be refined after
stakeholder interviews and prototype testing.

## 6. Non-Goals for Initial Release

The following are not required for the initial release:

- Machine-learning-based environmental forecasting.
- Automated irrigation or farm equipment control.
- Advanced weather prediction.
- Complex simulation of agricultural processes.
- Complete replacement of Ear2Earth's sonification tools.

## 7. Potential Future Features

Ideas discussed with the project partner include:

- Heatmaps for environmental variables.
- Threshold indicators for freezing or wildfire risk.
- Weather API overlays.
- Evapotranspiration-related visualizations.
- Educational activities and guided questions.
- Different interfaces for researchers and learners.

These are potential enhancements, not confirmed
initial-release requirements.

## 8. Open Questions

1. Which stations and sensors should be prioritized for the
   initial release?
2. How should soil depth and additional sensor metadata be represented?
3. What performance targets should the application meet?
4. How should missing and stale measurements be visualized?
5. How will the team validate the application with real users?
6. What are the final production hosting and deployment requirements?

## 9. Current Implementation Status

As of Repo Checkpoint 2, Farm2Table has a working frontend
and backend implementation using React, Vite, Node.js,
Express, and MongoDB.

The current implementation supports station selection,
dynamic sensor discovery, latest sensor values, and
historical time-series visualization using Plotly.

| Requirement | Status | Current Implementation |
| --- | --- | --- |
| FR1 — Interactive Map | Partial | Station selection is available through a dropdown. Geographic map navigation is pending. |
| FR2 — Station Dashboard | Partial | Users can select sensors and view their latest measurements. Full station status and communication details are pending. |
| FR3 — Spatial Data Exploration | Not implemented | Cross-station geographic visualization is pending. |
| FR4 — Time-Series Visualization | Partial | Interactive Plotly charts and predefined time ranges are implemented. Custom dates, gap handling, and multiple-variable comparison are pending. |
| FR5 — Sensor Metadata | Partial | Dynamic sensor discovery, sensor names, measurement variables, and available units are supported. Depth and deployment metadata visualization are pending. |
| FR6 — Data Comparison | Not implemented | Multiple-series comparison is pending. |
| FR7 — Data Export | Not implemented | Chart image export is available, but measurement data export is pending. |

Backend translation and sensor metadata behavior are covered
by automated tests in `backend/tests/translate.test.js`,
including timestamp normalization, unit parsing, sensor
discovery, latest measurements, and missing or invalid values.

The repository also contains sample datasets, development
scripts, and GitHub Actions CI configuration.

Remaining requirements will be implemented and validated
during the winter and spring terms.
