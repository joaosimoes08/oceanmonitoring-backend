# Architecture Specification

> A detailed breakdown of the Ocean Monitoring Backend's system design, middleware pipeline, and data flow patterns.

## 1. High-Level Design Pattern

The application is built using a **Modular Monolith** architecture with a focus on **Service-Layer separation**. It utilizes a decoupled routing system where each domain (buoys, energy, wave data, etc.) is handled by dedicated routes and controllers.

By leveraging **Express.js 5**, the system takes advantage of enhanced asynchronous error handling and performance optimizations, making it suitable for high-frequency telemetry ingestion.

## 2. Server Pipeline (Middleware Stack)

Every request entering the system traverses a standardized security and processing pipeline:

1.  **Helmet**: Hardens the server by setting various HTTP headers (Content-Security-Policy, X-Frame-Options, etc.).
2.  **CORS**: Restricts Cross-Origin requests to known administrative frontends (e.g., `http://10.0.0.249:3002`).
3.  **Morgan**: Provides real-time traffic logging for developmental visibility.
4.  **Rate Limiter**: Implemented in `src/middleware/rateLimiter.js`, this prevents brute-force attacks and shields the database from faulty IoT devices that might enter rapid-fire retry loops.
5.  **Authentication**:
    *   **API Key Auth**: Used for IoT hardware communicating with ingestion endpoints.
    *   **Clerk Auth**: Used for administrative sessions (Users).
6.  **Express JSON Parser**: Validates and parses incoming JSON payloads.

## 3. Persistence Layer (PostgreSQL Singleton)

The backend utilizes a **Bare-Metal PostgreSQL** strategy over cloud-based RDS to ensure zero-latency internal TCP communication (loopback) and total data sovereignty.

### Connection Pooling
The connection is managed via the `pg` (node-postgres) library in `src/lib/db.js`. It implements a **Singleton Pool pattern**, which:
- Minimizes overhead by reusing active connections.
- Prevents database socket exhaustion during peak telemetry bursts.
- Handles unexpected idle client errors gracefully to ensure 24/7 uptime.

### Schema Management
On startup, the backend executes a **Schema Verification** step. It reads `sqlschema.sql` and uses `CREATE TABLE IF NOT EXISTS` logic to ensure the environment is correctly provisioned without requiring manual migration tools.

## 4. Execution Flow: IoT Ingestion

1.  **Hardware Request**: A buoy sends a `POST` request to `/api/v1/energy_readings`.
2.  **Validation**: `express-validator` (where applicable) or internal controller logic verifies payload integrity.
3.  **Controller Logic**: The controller sums raw harvester inputs (e.g., three electromagnetic plates) into a single power metric.
4.  **Database Mutation**: The `db.insertQuery` helper generates a parameterized SQL statement to safely persist the record.
5.  **Feedback**: A `201 Created` response is returned to the device, typically within <30ms.
