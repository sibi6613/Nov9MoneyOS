# Mani - Voice-First Financial Assistant

## Overview

Mani is a landing page for a voice-first financial management application inspired by Apple's premium product page aesthetics. The application is designed to capture early-access waitlist signups through an engaging, minimalist interface featuring smooth animations and high-quality visual storytelling. Built as a full-stack TypeScript application with a React frontend and Express backend, it showcases a modern tech stack with a focus on design excellence and user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, providing fast hot module replacement (HMR)
- **Wouter** for lightweight client-side routing instead of React Router
- **TanStack Query** (React Query) for server state management and API communication

**UI Component System**
- **shadcn/ui** component library following the "New York" style variant
- **Radix UI** primitives for accessible, unstyled UI components
- **Tailwind CSS** for utility-first styling with custom design tokens
- **Framer Motion** for advanced animations and transitions
- **Class Variance Authority (CVA)** for managing component variants

**Design System**
- Custom Tailwind configuration extending the base theme with design tokens for colors, spacing, and typography
- Dark mode support with CSS variables for theming
- Apple-inspired typography using Inter font family (SF Pro Display fallback)
- Premium minimalist aesthetic with focus on high-contrast elements and subtle gradients

**State Management**
- Form handling via React Hook Form with Zod schema validation
- Toast notifications using custom hook-based system
- Component-level state for dialogs and UI interactions

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for API routing and middleware
- Custom Vite integration for development mode with HMR support
- Request/response logging middleware for API monitoring
- In-memory storage abstraction with interface-based design for future database migration

**Storage Layer**
- **IStorage interface** defining CRUD operations for data persistence
- **MemStorage** as in-memory implementation for development/prototyping
- Prepared for PostgreSQL migration via Drizzle ORM integration
- Schema definitions using Drizzle with Zod validation

**API Design**
- RESTful API structure with `/api` prefix convention
- JSON request/response format with proper error handling
- Raw body preservation for webhook integrations

### Database Schema

**Drizzle ORM Configuration**
- PostgreSQL dialect configured for production deployment
- Schema-first approach with TypeScript type generation
- Migration system configured via `drizzle-kit`

**Data Models**
- **users**: User authentication with username/password (UUID primary keys)
- **waitlist_entries**: Email capture for early access signups with timestamps
- Zod schemas for runtime validation of insert operations

### Authentication & Authorization

Currently implements basic user schema preparation but authentication flow not yet implemented. The architecture supports future integration of session management via `connect-pg-simple` for PostgreSQL-backed sessions.

### Deployment Architecture

**Build Process**
- Client: Vite builds optimized production bundle to `dist/public`
- Server: esbuild bundles Express server as ESM module to `dist`
- Single deployment artifact combining static assets and API server

**Environment Configuration**
- `NODE_ENV` for environment detection (development/production)
- `DATABASE_URL` for PostgreSQL connection (required for production)
- Replit-specific plugins for development experience enhancements

**Routing Strategy**
- Development: Vite middleware serves client with HMR
- Production: Express serves pre-built static assets from `dist/public`
- API routes prefixed with `/api` to avoid conflicts with client-side routing

## External Dependencies

### Third-Party Services

**Database**
- **Neon Serverless PostgreSQL** (`@neondatabase/serverless`) - Configured as the production database provider
- Connection pooling and serverless-optimized driver for edge deployments

**UI Component Libraries**
- **Radix UI** - Complete suite of accessible, unstyled UI primitives (accordion, dialog, dropdown, popover, etc.)
- **shadcn/ui** - Pre-styled components built on Radix with customizable design system
- **Lucide React** - Icon library for consistent iconography

**Animation & Interaction**
- **Framer Motion** - Advanced animation library for page transitions and micro-interactions
- **Embla Carousel** - Touch-friendly carousel component

**Form Management**
- **React Hook Form** - Performant form state management
- **Zod** - Schema validation for forms and API payloads
- **@hookform/resolvers** - Integration between React Hook Form and Zod

**Development Tools**
- **Replit Development Plugins** - Enhanced development experience including cartographer (code mapping), error overlays, and dev banner
- **PostCSS** with Autoprefixer for CSS compatibility

### Asset Requirements

The application references external image assets stored in `attached_assets/generated_images/`:
- Hero background: Dark soundwave/data visualization background
- 3D smartphone mockup: Premium photorealistic render for product showcase

### Build Dependencies

- **TypeScript** - Type safety across client and server
- **tsx** - TypeScript execution for development server
- **esbuild** - Fast bundling for server code
- **Vite** - Client bundling and development server