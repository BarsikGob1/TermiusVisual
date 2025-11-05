# ARMT VPN Landing Page

## Overview

ARMT VPN is a Russian-language VPN service landing page built with React, TypeScript, and Express. The application serves as a marketing website for a VPN service with Telegram bot integration for customer acquisition and support. It features a modern, cyberpunk-inspired design with glass morphism effects and neon gradient accents, drawing inspiration from Termius.com's aesthetic while maintaining its own unique identity.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type safety
- **Vite** as the build tool and development server with hot module replacement (HMR)
- **Wouter** for client-side routing (lightweight alternative to React Router)
- Single-page application (SPA) architecture with all routes handled client-side

**UI Component System**
- **shadcn/ui** component library (New York style variant) with Radix UI primitives
- **Tailwind CSS** for styling with custom design tokens and dark mode support
- **Framer Motion** for animations and transitions
- Component path aliases configured (`@/components`, `@/lib`, `@/hooks`)
- CSS variables-based theming system supporting light/dark modes

**State Management**
- **TanStack Query (React Query)** for server state management and data fetching
- Custom hooks pattern for component logic encapsulation
- Context API for global UI state (toast notifications, tooltips)

**Design System**
- Glass morphism cards with backdrop blur and semi-transparent backgrounds
- Cyan-to-blue gradient accents (`#00f2fe` to `#4facfe`)
- Custom spacing units based on Tailwind's scale (4, 6, 8, 12, 16, 20, 24)
- Inter font family via Google Fonts
- Neon/cyberpunk visual identity with hover glow effects

### Backend Architecture

**Server Framework**
- **Express.js** running on Node.js
- Development mode with Vite middleware integration for HMR
- Production mode serves pre-built static assets
- Custom request logging middleware for API endpoints

**Application Structure**
- Separation of concerns: routes, storage layer, and server setup
- Memory-based storage implementation (MemStorage) for user data
- Extensible storage interface (IStorage) allowing future database integration
- RESTful API design with `/api` prefix for all endpoints

**Development vs Production**
- Development: Vite dev server with middleware mode for SSR template rendering
- Production: Static file serving from `dist/public`
- Replit-specific plugins for error overlay and development tools in dev mode

### Data Storage Solutions

**Current Implementation**
- In-memory storage using JavaScript Map for user data
- User schema with fields: id (UUID), username, password

**Database Configuration (Ready for Migration)**
- **Drizzle ORM** configured with PostgreSQL dialect
- Schema definitions in TypeScript using Drizzle's type-safe API
- **Neon Database** (@neondatabase/serverless) as the PostgreSQL provider
- Migration files output to `./migrations` directory
- Connection via `DATABASE_URL` environment variable

**Schema Design**
- Users table with UUID primary keys (generated via `gen_random_uuid()`)
- Zod validation schemas for runtime type checking
- Type inference from Drizzle schemas for TypeScript safety

### Authentication and Authorization

**Current State**
- User creation and retrieval methods defined in storage interface
- Password storage (currently plain text in memory - not production-ready)
- Username uniqueness constraint in schema

**External Integration**
- Primary user interaction through Telegram bot (`@armt_robot`)
- No traditional web-based authentication implemented
- Session management prepared with `connect-pg-simple` package

### External Dependencies

**Third-Party Services**
- **Telegram Bot Integration**: Primary channel for customer support and service activation (`https://t.me/armt_robot`)
- **Telegram Channel**: Marketing and updates channel (`https://t.me/armt_vpn`)
- **Google Fonts**: Inter font family for typography

**Key NPM Packages**
- **UI/UX**: Radix UI primitives, Framer Motion, Lucide icons, React Icons (Telegram icon)
- **Data Management**: TanStack Query, Drizzle ORM, Zod
- **Development**: TypeScript, Vite, esbuild, tsx
- **Styling**: Tailwind CSS, class-variance-authority, clsx, tailwind-merge

**Database & Session**
- Neon serverless PostgreSQL driver
- connect-pg-simple for PostgreSQL session store (configured but not actively used)
- Drizzle Kit for database migrations

**Build & Deployment**
- Vite for frontend bundling (outputs to `dist/public`)
- esbuild for backend bundling (outputs to `dist`)
- Environment-based configuration for development vs production