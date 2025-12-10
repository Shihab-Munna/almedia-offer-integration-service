# Almedia Backend Coding Challenge - Offer Extraction System

A scalable NestJS application for extracting, validating, and storing offers from multiple external offer providers.

## Features

- **Multiple Provider Support**: Easily extensible architecture supporting 20+ offer providers
- **Validation & Error Handling**: Individual offer validation with graceful error handling
- **SOLID Principles**: Clean architecture following SOLID principles
- **TDD**: Comprehensive unit and integration tests
- **TypeORM Migrations**: Database schema managed via migrations
- **Scheduled Jobs**: Automated daily extraction via cron jobs

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Docker & Docker Compose (for Docker setup)

## Installation

```bash
# Clone the repository
git clone https://github.com/Shihab-Munna/almedia-offer-integration-service.git
cd almedia-offer-integration-service

# Install dependencies
npm install
```

## Build

```bash
# Build the project
npm run build
```

## Testing

```bash
# Run unit tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov

# Run E2E tests
npm run test:e2e
```

## Running Locally

### Option 1: With Local PostgreSQL

1. **Start PostgreSQL** (if not already running):
   ```bash
   # macOS with Homebrew
   brew services start postgresql@14
   
   # Or use Docker
   docker run -d --name postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:14-alpine
   ```

2. **Create the database**:
   ```bash
   # Connect to PostgreSQL
   psql -U postgres
   
   # Create database
   CREATE DATABASE almedia_offers;
   \q
   ```

3. **Configure environment variables**:
   Create a `.env` file in the root directory:
   ```env
   DB_HOST=localhost
   DB_PORT=5433
   DB_USERNAME=postgres
   DB_PASSWORD=postgres
   DB_NAME=almedia_offers
   
   NODE_ENV=development
   
   OFFER1_URL=http://localhost:3002/offer1
   OFFER2_URL=http://localhost:3002/offer2
   ```

4. **Run migrations**:
   ```bash
   npm run migration:run
   ```

5. **Start mock API server** (optional, for testing):
   ```bash
   npm run mock:server
   ```

6. **Start the application**:
   ```bash
   npm run start:dev
   ```

The application will start on `http://localhost:3000`

### Option 2: With Docker Compose (Recommended)

1. **Start services**:
   ```bash
   # Start PostgreSQL only
   docker-compose up -d postgres
   
   # Or start PostgreSQL + Mock API
   docker-compose up -d
   ```

2. **Wait for services to be ready** (about 10 seconds):
   ```bash
   docker-compose ps
   ```

3. **Configure environment variables**:
   Create a `.env` file:
   ```env
   DB_HOST=localhost
   DB_PORT=5433
   DB_USERNAME=postgres
   DB_PASSWORD=postgres
   DB_NAME=almedia_offers
   
   NODE_ENV=development
   
   OFFER1_URL=http://localhost:3002/offer1
   OFFER2_URL=http://localhost:3002/offer2
   ```

4. **Run migrations**:
   ```bash
   npm run migration:run
   ```

5. **Start the application**:
   ```bash
   npm run start:dev
   ```

### Docker Compose Services

- **PostgreSQL**: Running on port `5433` (mapped from container port 5432)
- **Mock API**: Running on port `3002` (mapped from container port 3001, optional for testing)

**Note**: If you don't need the mock API, you can start only PostgreSQL:
```bash
docker-compose up -d postgres
```

To stop services:
```bash
docker-compose down
```

To view logs:
```bash
docker-compose logs -f
```

## Usage

### Manual Extraction

**Using CLI script:**
```bash
# Extract from all providers
npm run extract

# Extract from specific provider
npm run extract offer1
```

**Using HTTP endpoints** (when app is running):
```bash
# Extract from all providers
curl http://localhost:3000/offers/extract

# Extract from specific provider
curl http://localhost:3000/offers/extract/offer1

# Get all offers
curl http://localhost:3000/offers

# Get offers by provider
curl http://localhost:3000/offers?provider=offer1
```

### Automatic Extraction
The job runs automatically daily at 2 AM via cron schedule.

## Adding New Providers

1. Create provider folder: `src/offers/providers/offer3/`
2. Create API response interfaces: `interfaces/offer3-api-response.interface.ts`
3. Create transformer: `offer3/offer3.transformer.ts`
4. Create provider: `offer3/offer3.provider.ts` implementing `IOfferProvider`
5. Register in `OfferProviderFactory`
6. Add provider URL to environment variables

## Environment Variables
Check .env.example


## License

ISC
