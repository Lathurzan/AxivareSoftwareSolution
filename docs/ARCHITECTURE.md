# Axivare Enterprise System Architecture Documentation

## Overview
Axivare Software Solution is architected as an enterprise monorepo workspace containing modular, isolated projects that communicate strictly via REST APIs.

## Architecture Blueprint

```text
               +-----------------------+
               |    Public Website     |
               | (company-website App) |
               +-----------+-----------+
                           |
                           |  REST API
                           v
               +-----------+-----------+
               |     Nginx Gateway     |
               +-----------+-----------+
                           |
                           |  Reverse Proxy
                           v
               +-----------+-----------+
               |      Backend API      |
               |     (backend-api)     |
               +-----------+-----------+
                           |
         +-----------------+-----------------+
         |                 |                 |
         v                 v                 v
   +-----------+     +-----------+     +-----------+
   | PostgreSQL|     |Cloudinary |     | SMTP Email|
   | Database  |     | Storage   |     | Service   |
   +-----------+     +-----------+     +-----------+
```

## Shared Libraries (`@axivare/shared`)
- **Interfaces**: Strongly-typed system entities (`User`, `Project`, `Blog`, `Service`, `Career`, `ContactMessage`).
- **Schemas**: Zod validation schemas for forms and API requests.
- **Enums**: System-wide enums.
- **Constants**: API route configurations and metadata defaults.

## Monorepo Rules
1. **Single Responsibility**: Each file has one duty (<300 lines per component, <250 lines per page).
2. **Server Components by Default**: Client components are strictly reserved for stateful user interactions.
3. **No Direct Database Access in Frontend**: All data access is mediated through REST APIs.
