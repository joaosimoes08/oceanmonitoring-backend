# Ocean Monitoring Backend

A Node.js/Express backend for the Ocean Monitoring project, featuring Supabase integration and a file-based logging system.

## Features

- **API Architecture**: Built with Express.js and modular routing (v1).
- **Authentication**: JWT-based API key authentication middleware.
- **Database**: Integrated with Supabase.
- **Logging**: JSON file-based logging system with persistent storage.
- **Security**: Implements Helmet and CORS for security best practices.

## Prerequisites

- Node.js (v14+ recommended)
- npm

## Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

## Configuration

Create a `.env` file in the root directory with the following variables:

```env
PORT=3001
API_KEY=your_api_key_here
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
```

## Usage

### Development

Run the server in development mode with hot-reloading:

```bash
npm run dev
```

### Production

Start the server:

```bash
npm start
```

## API Endpoints

### Logs (`/api/v1/logs`)
- **GET /**: Retrieve all system logs.
- **POST /**: Create a new log entry.
    - Body: `{ "type": "INFO", "source": "System", "message": "..." }`

### Example (`/api/v1/example`)
- **GET /**: Get example data.
- **POST /**: Post example data.

### Users (`/api/v1/users`)
- **GET /**: Retrieve users.
- **POST /**: Update user role.

### Buoys (`/api/v1/buoys`)
- **GET /**: Retrieve buoys.
- **POST /**: Update buoy.
- **DELETE /**: Delete buoy.

### Test (`/api/v1/test`)
- **GET /**: Test GET endpoint.
- **POST /**: Test POST endpoint.

### Alert Rules (`/api/v1/alert-rules`)
- **GET /**: Retrieve all alert rules.
- **POST /**: Create or update an alert rule.
    - Create Body: `{ "name": "...", "target": "...", "threshold_value": "...", "threshold_unit": "...", "category": "...", "severity": "..." }`
    - Update Body: `{ "id": "...", ... }`
- **DELETE /**: Delete an alert rule.
    - Body: `{ "id": "..." }`

### Alerts (`/api/v1/alerts`)
- **GET /**: Retrieve all alerts.
- **POST /**: Create an alert or update status.
    - Create Body: `{ "severity": "...", "message": "...", "source": "..." }`
    - Update Status Body: `{ "id": "...", "status": "ignored|resolved" }`

### Common Headers
- `Authorization`: Bearer <API_KEY>
- `Content-Type`: application/json (for POST/PUT requests)
