# Axivare Enterprise Platform Architecture

Welcome to the **Axivare Enterprise Software Platform**. This repository is structured as a modular, scalable, maintainable enterprise monorepo workspace.

## Workspace Architecture

```text
workspace/
├── company-website/    # Public SEO-optimized Next.js marketing portal
├── admin-dashboard/    # Internal administrator dashboard
├── backend-api/        # REST API, Auth, Business logic & DB integration
├── shared/             # Shared TypeScript types, schemas, interfaces, & contracts
├── docs/               # Architecture, API docs, ERD, and developer onboarding
├── docker/             # Dockerfiles & docker-compose configurations
├── scripts/            # Database seeding, migration, & automation scripts
├── nginx/              # Reverse proxy & routing rules
├── .github/            # GitHub Actions CI/CD workflows
└── README.md
```

## Getting Started

### Prerequisites
- **Node.js**: v18.x or v20.x
- **npm**: v9.x or v10.x

### Installation
```bash
npm install
```

### Running Development Servers
- **Company Website**: `npm run dev:website`
- **Admin Dashboard**: `npm run dev:admin`
- **Backend API**: `npm run dev:backend`

### Code Quality & Builds
```bash
npm run typecheck
npm run lint
npm run build
```

## Architectural Guidelines
- Single responsibility for every file and component (<300 lines per component).
- Server Components by default; Client Components only when interaction is required.
- Zero `any` types; all types imported from `@axivare/shared` or local feature interfaces.
- Strict REST API communication between frontend and backend.
