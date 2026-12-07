# Farm2Table - Risk Register

This document tracks risks that may affect the development
and delivery of Farm2Table.

**Last Updated:** 2026-12-06

## Risk Summary

| Rank | Risk | Type | Owner | Status |
| --- | --- | --- | --- | --- |
| 1 | Delays in frontend design and integration | Technical | Annika Etchison | Open |
| 2 | Performance with large sensor datasets | Technical | Aron Meraz | Open |
| 3 | Production deployment and hosting | Technical | TBD | Pending verification |
| 4 | Lack of database access | Technical | Thao Nguyen | Closed |

## Risk 1: Delays in Frontend Design and Integration

- **Status:** Open
- **Priority:** High
- **Type:** Technical
- **Identified:** 2026-11-20
- **Owner:** Annika Etchison

### Description

Backend data retrieval, dynamic sensor selection,
and interactive Plotly graphs have been implemented.
However, final partner approval of the Figma design
has not been confirmed.

### Impact

Delays in finalizing the frontend design could result
in additional development effort and delay the delivery
of an integrated application.

### Mitigation

- Finalize the Figma design with the project partner.
- Continue developing reusable frontend components.
- Maintain communication between team members.
- Conduct regular integration testing.

### Decision Needed

Confirm partner approval of the Figma design and
establish the final frontend requirements.

**Original deadline:** 2026-12-04\
**Revised deadline:** Pending partner confirmation.

## Risk 2: Performance with Large Sensor Datasets

- **Status:** Open
- **Priority:** Medium
- **Type:** Technical
- **Identified:** 2026-11-20
- **Owner:** Aron Meraz

### Description

Increasing volumes of historical sensor data may affect
API performance and graph rendering.

### Impact

Large datasets could reduce application responsiveness,
particularly on the planned touchscreen kiosk.

### Mitigation

- Implement data aggregation and downsampling.
- Optimize historical data queries.
- Conduct performance testing with larger datasets.

## Risk 3: Production Deployment and Hosting

- **Status:** Pending verification
- **Priority:** High
- **Type:** Technical
- **Identified:** 2026-12-06
- **Owner:** TBD

### Description

Production deployment depends on hosting infrastructure,
environment configuration, and secure access to MongoDB.

### Impact

Deployment or configuration issues could prevent users
from accessing the application in production.

### Mitigation

- Confirm the production hosting environment.
- Verify the production URL and deployment workflow.
- Configure environment variables securely.
- Document deployment and rollback procedures.
- Test changes before deploying to production.

## Risk 4: Lack of Database Access

- **Status:** Closed
- **Original Priority:** High
- **Type:** Technical
- **Identified:** 2026-10-25
- **Resolved:** 2026-11-19
- **Owner:** Thao Nguyen

### Resolution

Database access has been established through communication
with Rory. The MongoDB connection string was shared
securely through Signal.

The team has successfully implemented and tested sensor
data retrieval, dynamic sensor discovery, and historical
data visualization using synthetic sensor data.

An `.env.example` file provides configuration guidance
without exposing database credentials in the repository.

## External Prerequisites

| External Prerequisite | Who Asked | Asked On | Status |
| --- | --- | --- | --- |
| MongoDB database access | Thao Nguyen | TBD | Granted |
| Synthetic sensor dataset | TBD | TBD | Granted |
| Partner approval of Figma design | Annika Etchison | TBD | Pending confirmation |
| Production hosting and deployment access | TBD | TBD | Pending verification |

## Risk Management Process

- Review the risk register during each sprint.
- Assign an individual owner to every identified risk.
- Update risk status when new information becomes available.
- Track external prerequisites until they are resolved.
- Escalate unresolved blockers to the project partner or TA.

This document serves as the project's central risk register.
