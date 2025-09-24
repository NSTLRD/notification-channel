# Notification System

A comprehensive notification system that allows sending messages by categories (Sports, Finance, Movies) through multiple channels (SMS, Email, Push) to subscribed users.

## Architecture Overview

This is a monorepo with two main applications:
- **Backend**: Java 21 + Spring Boot 3.3+ with PostgreSQL
- **Frontend**: ClojureScript + shadow-cljs + Reagent

### Key Features

- ✅ **Clean Architecture**: SOLID principles, layered architecture
- ✅ **Strategy Pattern**: Pluggable notification channels (SMS, Email, Push)
- ✅ **Retry Logic**: Automatic retry with exponential backoff for failed notifications
- ✅ **Comprehensive Logging**: Full audit trail of all notification attempts
- ✅ **Real-time UI**: ClojureScript frontend with live notification logs
- ✅ **Database Migrations**: Flyway with proper schema and seed data
- ✅ **Validation**: Jakarta Validation with global exception handling
- ✅ **Testing**: Unit tests for all layers with Testcontainers
- ✅ **API Documentation**: OpenAPI/Swagger integration

## Quick Start

### Prerequisites

- Java 21+
- Node.js 16+
- Docker & Docker Compose
- Maven 3.9+

### 1. Start the Database

```bash
# Start PostgreSQL with Docker Compose
docker-compose up -d db

# Verify database is running
docker-compose ps
```

The database will be available at `localhost:5432` with:
- Database: `notifications`
- Username: `app` 
- Password: `app`

You can also access Adminer at `http://localhost:8081` for database management.

### 2. Start the Backend

```bash
cd backend

# Install dependencies and run
./mvnw spring-boot:run

```

The backend will be available at `http://localhost:8080/api/v1`

API Documentation: `http://localhost:8080/api/v1/swagger-ui.html`

### 3. Start the Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Endpoints

### Base URL: `http://localhost:8080/api/v1`

### Messages
- **POST** `/messages` - Create and send a new message
  ```json
  {
    "category": "SPORTS|FINANCE|MOVIES",
    "body": "Your notification message (max 1000 chars)"
  }
  ```

### Notification Logs
- **GET** `/notifications/logs?page=0&size=50` - Get paginated notification logs (ordered by creation date desc)

### Catalogs
- **GET** `/catalogs/categories` - Get available categories `["SPORTS","FINANCE","MOVIES"]`
- **GET** `/catalogs/channels` - Get available channels `["SMS","EMAIL","PUSH"]`

## Example Usage

### Send a Sports Notification

```bash
curl -X POST http://localhost:8080/api/v1/messages \
  -H "Content-Type: application/json" \
  -d '{
    "category": "SPORTS",
    "body": "Breaking: Local team wins championship!"
  }'
```

### Get Notification Logs

```bash
curl "http://localhost:8080/api/v1/notifications/logs?page=0&size=10"
```

## Database Schema

### Users and Preferences
- Users can subscribe to multiple categories (SPORTS, FINANCE, MOVIES)
- Users can set preferred channels (SMS, EMAIL, PUSH)
- Only users subscribed to a category AND having the channel preference receive notifications

### Notification Logs
All notification attempts are logged with:
- Message ID, User ID, Channel used
- Status (SENT, FAILED, QUEUED)
- Number of attempts, latency, error messages
- Timestamps for full audit trail

### Seed Data
The system comes pre-loaded with:
- 8 users with various subscription and channel combinations
- Categories: SPORTS, FINANCE, MOVIES
- Channels: SMS, EMAIL, PUSH

## Testing

### Run Backend Tests

```bash
cd backend
./mvnw test
```

Tests include:
- **Unit Tests**: Services, Controllers with Mockito
- **Integration Tests**: Repository tests with Testcontainers
- **Web Tests**: Controller tests with MockMvc
- **Full Coverage**: All business logic scenarios including error cases

### Test Structure

```
src/test/java/
├── services/
│   ├── MessageServiceImplTest.java
│   └── NotificationServiceImplTest.java
├── controllers/
│   └── MessageControllerTest.java
└── repositories/
    └── UserRepositoryTest.java
```

## Development

### Backend Development

The backend follows clean architecture principles:

```
src/main/java/com/example/notifications/
├── controllers/          # REST endpoints
├── services/            # Business logic
├── repositories/        # Data access
├── domain/             # Entities and enums
├── dto/               # Request/Response DTOs
├── mapper/            # MapStruct mappers
├── exceptions/        # Global exception handling
└── config/           # Configuration
```

### Key Design Patterns

1. **Strategy Pattern**: `NotificationChannel` interface with SMS, Email, Push implementations
2. **Factory/Registry**: `ChannelSelector` resolves channels by enum
3. **Template Method**: Common notification flow with retries and logging
4. **Repository Pattern**: Spring Data JPA repositories
5. **DTO Pattern**: Separate request/response objects with validation

### Frontend Development

The ClojureScript frontend uses Re-frame for state management:

```
src/app/
├── core.cljs          # Application entry point
├── db.cljs           # Application state schema
├── events.cljs       # Event handlers (business logic)
├── subs.cljs         # Subscriptions (data queries)
└── views.cljs        # UI components
```

### Adding New Notification Channels

1. Create a new `ChannelCode` enum value
2. Add corresponding `Channel` database entry in migration
3. Implement `NotificationChannel` interface
4. Annotate with `@Component("CHANNEL_NAME")`
5. Update frontend catalogs


## Production Considerations


### Deployment
- Create Docker images for both applications
- Use Docker Compose for local development
- Consider Kubernetes for production
- Set up CI/CD pipelines

## Troubleshooting

### Common Issues

**Database Connection Issues**
```bash
# Check if PostgreSQL container is running
docker-compose logs db

# Restart the database
docker-compose restart db
```

**Backend Won't Start**
```bash
# Check Java version
java -version

# Clean and rebuild
./mvnw clean compile

# Check application logs
./mvnw spring-boot:run -Dspring-boot.run.arguments="--logging.level.com.example.notifications=DEBUG"
```

**Frontend Issues**
```bash
# Clear shadow-cljs cache
rm -rf .shadow-cljs/

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**CORS Issues**
- Backend runs on port 8080, frontend on 3000
- CORS is configured in Spring Boot for local development
- For production, use proper reverse proxy configuration

## Authors
- Starling Diaz - [Author]()
- Linkedin - [https://www.linkedin.com/in/starling-diaz-908225181/]()
- starlingdiaz70@gmail.com - [email]()
