# Core Design Decisions
I used Strategy Pattern with Factory Pattern for provider management.

Reason:
- Each provider has different API structures but same behavior (extract offers)
- Strategy Pattern allows interchangeable provider implementations
- Factory Pattern centralizes provider creation and management
- Easy to add new providers without modifying existing code

Alternative: Direct provider instantiation in service
- Rejected because it would require service changes for each new provider, violating Open/Closed Principle

### Database: PostgreSQL
I used PostgreSQL as the database.

Why:
- Robust, production-ready relational database
- Excellent TypeORM support
- ACID compliance for data integrity
- Handles concurrent operations well

Alternatives: MySQL, SQLite
- MySQL: Similar features, but PostgreSQL has better JSON support and handles concurrent writes better.
- SQLite: Not suitable for production, limited concurrency

### ORM: TypeORM

We use TypeORM for database operations.

Why:
- Native TypeScript support
- Migration system for schema management
- Repository pattern built-in
- Active development and good NestJS integration

Alternatives: Prisma, Sequelize
- Prisma: More opinionated, less flexible
- Sequelize: Less TypeScript-friendly
