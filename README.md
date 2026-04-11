# Ocean Monitoring Backend

> High-performance telemetry ingestion and data persistence engine for the Ocean Energy IoT ecosystem. Built as a core component for a university dissertation on hybrid marine energy harvesting.

[![Node.js version](https://img.shields.io/badge/Node.js-20.x-green)](https://nodejs.org/)
[![Express version](https://img.shields.io/badge/Express-5.x-blue)](https://expressjs.org/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791)](https://www.postgresql.org/)
[![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF)](https://clerk.com/)

## Why This Exists

The Ocean Monitoring Backend serves as the "brain" for the IoT ecosystem. It is designed to handle high-velocity telemetry from hybrid harvesting buoys—specifically processing complex data from electromagnetic and piezoelectric sources. By centralizing logic around a bare-metal PostgreSQL instance, the system ensures data sovereignty, low latency, and robust persistence for long-term academic analysis.

## Quick Start

### 1. Prerequisites

- **Node.js**: v20.x (LTS) or higher
- **PostgreSQL**: v15 or higher (Local instance)

### 2. Installation

```bash
# Clone the repository
git clone https://github.com/joaosimoes08/oceanmonitoring-backend.git
cd oceanmonitoring-backend

# Install dependencies
npm install
```

### 3. Configuration

Create a `.env` file in the root directory:

```env
PORT=3001
API_KEY=your_secret_api_key_for_iot_devices
DB_CONNECTION_STRING=postgres://host:port/database
DB_USER=your_postgres_user
DB_PASSWORD=your_postgres_password
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

### 4. Running the Server

```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

The server will be available at `http://localhost:3001`.

## 📚 Extended Knowledge Base

For in-depth technical documentation, refer to the `/docs` directory:

1.  **[Architecture Specification](docs/architecture.md)**: Deep dive into the middleware pipeline and system design.
2.  **[Database Schema Analysis](docs/database-schema.md)**: Relational mapping and time-series optimization strategies.
3.  **[API Reference (v1)](docs/api-reference-v1.md)**: Full endpoint map and sample payloads for IoT integration.
4.  **[IoT Processing Logic](docs/iot-processing-logic.md)**: How harvester data is summed, validated, and persisted.
5.  **[Security & Compliance](docs/security-and-compliance.md)**: Dual-auth strategy using Clerk (users) and API Keys (devices).

## Key Features

- **Multi-Harvester Ingestion**: Specialized logic to aggregate electromagnetic and piezoelectric power readings from multiple sensors.
- **Auto-Initializing Schema**: The backend automatically verifies and applies the PostgreSQL schema on startup.
- **Hybrid Authentication**: Secure User management via Clerk combined with lightweight API Key authentication for low-power IoT hardware.
- **Granular Telemetry**: Dedicated tracks for energy, wave dynamics, tide levels, and buoy drift/status.
- **Firmware Tracking**: Comprehensive OTA (Over-The-Air) update management for physical buoy hardware.

## License

MIT © [Joao Simoes](https://github.com/joaosimoes08)
