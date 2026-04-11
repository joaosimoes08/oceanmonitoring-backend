# Database Schema Analysis

> A comprehensive analysis of the PostgreSQL relational schema, entity relationships, and time-series data storage strategies.

## 1. Core Entities

The system uses UUIDs (`gen_random_uuid()`) for primary keys across all major tables to ensure global uniqueness and prevent ID enumeration attacks.

### `buoys` (Hardware Registry)
The central registry for all physical hardware in the field.
- **Geospatial Tracking**: Stores both reference points (`ref_latitude/longitude`) and real-time position updates (`last_latitude/longitude`).
- **Health Monitoring**: Tracks battery life and operational status (`active`, `inactive`, `maintenance`).
- **Versioning**: Maintains a `firmware_version` string to coordinate OTA updates.

### `energy_readings` (Time-Series Telemetry)
Highly granular storage of harvester metrics.
- **Hybrid Power**: Separates `electromagnetic_power` and `piezoelectric_power` metrics.
- **Consumption Tracking**: Monitors the buoy's internal battery drain.
- **Temporal Indexing**: Data is ordered by `recorded_at` to facilitate efficient time-series querying.

### `wave_data` & `tides` (Environmental Context)
Contextual data for analyzing harvester efficiency against sea states.
- **Wave Metrics**: Significant height and period.
- **Tidal Variations**: Absolute height and type (`high`, `low`, `normal`).

## 2. Relational Mapping

The schema enforces strict referential integrity via Foreign Key (FK) constraints:

- `alerts`, `energy_readings`, `wave_data`, `tides`, and `firmware` all reference `buoys(id)`.
- **Constraint Philosophy**: If a buoy is decommissioned, cascaded deletions or restrictions are managed to preserve the integrity of the academic telemetry dataset.

## 3. Alerting & Governance

### `alert_rules`
A configuration-driven table that defines thresholds for autonomous monitoring.
- **Threshold Targets**: Can target any telemetric metric (e.g., drift, battery, power).
- **Severity Levels**: `info`, `warning`, `critical`.

### `alerts`
An immutable log of triggered events.
- **Lifecycle Management**: Tracks an alert from `active` to `ignored` or `resolved`.
- **Source Context**: Captures the specific module or hardware that triggered the event.

## 4. Firmware & Lifecycle

The `firmware` and `firmware_release_history` tables provide a robust audit trail for Over-The-Air (OTA) updates. This ensures that telemetry data can be cross-referenced with specific software versions to identify any data collection biases introduced by firmware changes.
