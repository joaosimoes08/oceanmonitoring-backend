# API Reference (v1)

> Full documentation of the RESTful API endpoints for the Ocean Monitoring project. All requests require a `Bearer` token in the `Authorization` header.

## Authentication
**Header**: `Authorization: Bearer <API_KEY>`
**Content-Type**: `application/json`

---

## Buoy Management (`/api/v1/buoys`)

### GET `/`
Retrieve a list of all registered buoys.
- **Success Response**: `200 OK` (Array of Buoy objects)

### POST `/`
Update a specific buoy's parameters or status.
- **Body**:
  ```json
  {
    "id": "uuid",
    "name": "string",
    "status": "active|inactive|maintenance",
    "last_latitude": 38.722,
    "last_longitude": -9.139
  }
  ```

---

## Energy & Telemetry (`/api/v1/energy_readings`)

### GET `/`
Fetch all historical energy readings.
- **Success Response**: `200 OK` (Array of reading objects)

### POST `/`
Ingest raw telemetry from local harvesters.
- **Note**: The backend sums multiple electrical inputs into total power scores.
- **Body**:
  ```json
  {
    "buoy_id": "uuid",
    "electromagnetic01": 15.5,
    "electromagnetic02": 10.2,
    "electromagnetic03": 5.0,
    "piezoelectric01": 2.1,
    "piezoelectric02": 1.9,
    "piezoelectric03": 2.5,
    "consumption": 1.2,
    "recorded_at": "ISO-8601 Timestamp (optional)"
  }
  ```

---

## Alerting System (`/api/v1/alerts`)

### GET `/`
Retrieve system alerts.
- **Success Response**: `200 OK`

### POST `/`
Trigger a new alert or update an existing alert's status.
- **Body (Create)**:
  ```json
  {
    "buoy_id": "uuid",
    "severity": "info|warning|critical",
    "message": "Potential drift anomaly detected",
    "source": "GPS-Module"
  }
  ```
- **Body (Update)**:
  ```json
  {
    "id": "uuid",
    "status": "ignored|resolved"
  }
  ```

---

## Environmental Metrics

### Wave Data (`/api/v1/wave_data`)
- **POST Body**:
  ```json
  {
    "buoy_id": "uuid",
    "significant_wave_height": 2.5,
    "wave_period": 8.0
  }
  ```

### Tides (`/api/v1/tides`)
- **POST Body**:
  ```json
  {
    "buoy_id": "uuid",
    "height": 1.2,
    "type": "high|low|normal"
  }
  ```

---

## Firmware & Updates (`/api/v1/firmware`)

### GET `/`
Retrieve firmware release history.

### POST `/`
Upload or register a new firmware binary metadata.
- **Body**:
  ```json
  {
    "buoy_id": "uuid",
    "url": "https://storage.local/ota/v1.1.bin",
    "version": "1.1.0",
    "sha256": "hash_string"
  }
  ```
