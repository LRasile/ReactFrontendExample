# Superset API Client

This library provides TypeScript clients and services for interacting with Apache Superset's REST API.

## Configuration

Edit `app/lib/superset/config.ts` to configure your Superset instance:

```typescript
export const supersetConfig: SupersetConfig = {
  baseUrl: "http://your-superset-instance.com",
  username: "your-username",
  password: "your-password",
};
```

Alternatively, you can use environment variables:

- `SUPERSET_BASE_URL` - The base URL of your Superset instance
- `SUPERSET_USERNAME` - Your Superset username
- `SUPERSET_PASSWORD` - Your Superset password

## Usage

### Using the Service Layer (Recommended)

```typescript
import { createSupersetService } from "./lib/superset/service";

const service = createSupersetService();
const dashboards = await service.getAllDashboards();
```

### Using the API Client Directly

```typescript
import { SupersetApiClient } from "./lib/superset";
import { supersetConfig } from "./lib/superset/config";

const client = new SupersetApiClient(supersetConfig);
const response = await client.getDashboards();
```

## Features

- **Authentication**: Automatic JWT token management with refresh
- **Type Safety**: Full TypeScript types for all API responses
- **Error Handling**: Comprehensive error handling with typed error responses
- **Service Layer**: High-level abstractions for common operations

## API Methods

### SupersetApiClient

- `getDashboards()` - Fetch all dashboards
- `getDashboard(id)` - Fetch a specific dashboard by ID

### SupersetService

- `getAllDashboards()` - Get all dashboards
- `getPublishedDashboards()` - Get only published dashboards
- `getDashboardById(id)` - Get a specific dashboard by ID
