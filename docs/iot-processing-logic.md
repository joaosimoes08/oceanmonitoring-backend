# IoT Processing Logic

> An in-depth look at how the backend processes, validates, and aggregates high-frequency telemetry data from hybrid buoy energy harvesters.

## 1. Hybrid Energy Aggregation

Unlike standard telemetric systems that store raw sensor outputs, this backend implements a **Pre-Persistence Aggregation Layer**. This is critical for simplifying frontend visualizations and dissertation-level data analysis.

### The Summation Algorithm
In the `energyReadings.controller.js`, the backend intercepts payloads containing micro-harvesting metrics:

- **Electromagnetic Harvesters**: Multiple induction plates (`electromagnetic01`, `02`, `03`) are summed into a single `electromagnetic_power` metric.
- **Piezoelectric Harvesters**: Multiple ceramic sensors (`piezoelectric01`, `02`, `03`) are summed into `piezoelectric_power`.

This logic ensures that the database records the **total instantaneous yield** of each modality, rather than fragmented raw sensor noise.

## 2. Temporal Normalization

IoT devices often experience jitter or latency issues. The backend handles this via two mechanisms:

1.  **Provided Timestamps**: If the buoy hardware includes a high-accuracy RTC (Real-Time Clock) and provides a `recorded_at` field, the backend honors that timestamp to maintain temporal accuracy.
2.  **Server Fallback**: If `recorded_at` is missing, the PostgreSQL `now()` function is used, establishing an arrival-time baseline for the data point.

## 3. Drift Calculation & Proactive Monitoring

The backend supports calculating the Euclidean distance between a buoy's `last_latitude/longitude` and its fixed `ref_latitude/longitude`. 

While the calculation is performed on the frontend for real-time visualization, the backend provides the **Alert Threshold API** (`alert_rules`) to ensure that any device exceeding its `max_drift` tolerance can be automatically flagged in the persistent alert log.

## 4. Firmware State Machine

The system manages buoy hardware via a version-based state machine:
- **Registry**: Buoys report their current `firmware_version` during every telemetry push.
- **Mismatch Detection**: The dashboard can compare reported versions against the latest record in the `firmware` table.
- **History Tracking**: All releases are logged in `firmware_release_history` to maintain a correlation between software versions and recorded energy efficiency.
