# Security & Compliance

> A comprehensive overview of the security measures, authentication paradigms, and data protection strategies implemented in the Ocean Monitoring Backend.

## 1. Dual-Tier Authentication Strategy

The system implements two distinct authentication tracks to balance high-security administrative access with low-overhead hardware communication.

### Administrative Access (Clerk)
For human-to-system interactions (e.g., the management dashboard), the backend leverages **Clerk**.
- **User Identity**: Manages session management, JWT verification, and multi-factor authentication (MFA) off-device.
- **RBAC**: Facilitates Role-Based Access Control to distinguish between field operators and system administrators.

### IoT Hardware Access (API Keys)
For machine-to-machine interactions (IoT devices pushing telemetry), the backend uses a **Secret API Key** mechanism.
- **Implementation**: Managed via the `auth.js` middleware.
- **Rationale**: Low-power IoT hardware often lacks the computational resources to handle complex OIDC flows or frequent JWT refreshes. A static, secret API Key transmitted over HTTPS provides sufficient protection for isolated telemetry channels.

## 2. Infrastructure Security

### Middleware Hardening
- **Helmet**: Disables predictive headers and enforces secure framing policies to prevent Clickjacking and MIME-type sniffing.
- **CORS**: Strictly enforced at the application layer to ensure that only the verified dashboard origin can interact with the API endpoints.
- **Rate Limiting**: Implemented via `express-rate-limit`, the system throttles requests to 100 per 10-minute window per IP. This mitigates both malicious DDoS attempts and accidental "retry storms" from faulty firmware.

## 3. Data Integrity & Sovereignty

- **Bare-Metal PostgreSQL**: By running the database locally within a secured network (using TCP loopback), the system eliminates the risks associated with public cloud database exposure and man-in-the-middle attacks.
- **Parameterized Queries**: All database interactions utilize the `pg` pool's parameterization (e.g., `$1, $2`). This effectively eliminates the risk of **SQL Injection (SQLi)**.
- **Input Validation**: Critical endpoints utilize `express-validator` to ensure that incoming telemetric values (e.g., coordinates, voltages) are within physically possible ranges.

## 4. Operational Logging

The backend maintains a persistent **Audit Log** (managed via `logs.controller.js`).
- **Traceability**: Every critical event, error, or authentication failure is recorded in a JSON-formatted log file.
- **Persistent Evidence**: These logs are stored outside the database level to ensure that even a database failure leaves a traceable footprint for incident response and academic verification.
