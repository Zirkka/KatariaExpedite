# Kataria LLC - NYC Permit Expediting Website

## Overview

Kataria LLC is a B2B service website for a NYC-based permit expediting and building compliance company. The application is a marketing/lead generation website that provides information about services and captures contact inquiries from potential clients. The site features a single-page design with smooth scrolling navigation, showcasing services for NYC developers and contractors who need assistance navigating building regulations, securing permits, and resolving violations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, using Vite as the build tool and development server. The application uses a component-based architecture with function components and hooks.

**Routing**: Wouter for lightweight client-side routing, though the current implementation is primarily a single-page application with smooth-scroll navigation to sections (Home component with Hero, Services, About, ContactForm, and Footer sections).

**UI Component Library**: Shadcn UI (New York style) with Radix UI primitives for accessible, headless components. The design system uses Tailwind CSS with custom color variables defined in CSS custom properties, supporting light/dark mode theming.

**State Management**: 
- React Query (TanStack Query) for server state management and API calls
- React Hook Form with Zod validation for form state
- Local component state with useState/useContext hooks

**Styling Approach**: Tailwind CSS utility-first framework with custom design tokens defined in `tailwind.config.ts` and `client/src/index.css`. The design follows specific guidelines in `design_guidelines.md` referencing professional B2B aesthetics with Inter/DM Sans typography.

**Design Pattern**: The application uses a centralized component library (`@/components/ui/*`) with composition patterns. Business components (`Navigation`, `Hero`, `Services`, `About`, `ContactForm`, `Footer`) consume these UI primitives.

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js, configured for ESM modules.

**API Design**: RESTful JSON API with endpoints:
- `POST /api/contact` - Submit contact inquiries with validation
- `GET /api/contact` - Retrieve contact inquiries (admin endpoint)

**Data Validation**: Zod schemas defined in shared module (`shared/schema.ts`) used for both client-side and server-side validation, ensuring type safety across the stack.

**Development/Production Mode**: Vite middleware integration for development with HMR, static file serving for production builds.

**Session Management**: Configuration suggests potential session support (connect-pg-simple package), though not actively implemented in current codebase.

**Error Handling**: Centralized error handling with zod-validation-error for user-friendly validation messages, custom error responses for API failures.

### Data Storage

**ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations.

**Database Provider**: Configured for Neon Database serverless PostgreSQL (via @neondatabase/serverless package).

**Schema Design**: Two primary tables defined in `shared/schema.ts`:
- `users` - User authentication (id, username, password)
- `contact_inquiries` - Contact form submissions (id, name, email, phone, projectType, message, createdAt)

**Migration Strategy**: Drizzle Kit for schema migrations, configured to output to `./migrations` directory.

**Development Storage**: In-memory storage implementation (`MemStorage` class) used for development/testing without database dependency. Implements `IStorage` interface for easy swapping with database-backed storage.

**Storage Abstraction**: Interface-based storage pattern (`IStorage`) allows switching between in-memory and database implementations without changing business logic.

### External Dependencies

**UI Component System**:
- Radix UI - Complete suite of accessible, unstyled component primitives (accordion, dialog, dropdown, select, toast, etc.)
- Shadcn UI configuration (New York style) for pre-built component patterns
- Tailwind CSS for utility-first styling
- class-variance-authority (CVA) for variant-based component styling
- Lucide React for icon components

**Form Handling**:
- React Hook Form - Form state management with performance optimization
- @hookform/resolvers - Integration with Zod validation
- Zod - Schema validation for type-safe forms and API contracts

**Database & ORM**:
- Drizzle ORM - Type-safe SQL query builder
- drizzle-zod - Generate Zod schemas from Drizzle tables
- @neondatabase/serverless - Neon PostgreSQL serverless driver
- connect-pg-simple - PostgreSQL session store for Express

**State & Data Fetching**:
- @tanstack/react-query - Server state management, caching, and synchronization
- date-fns - Date manipulation and formatting

**Build Tools**:
- Vite - Frontend build tool and dev server
- esbuild - Backend bundling for production
- TypeScript - Type safety across the stack
- PostCSS with Autoprefixer - CSS processing

**Development Tools**:
- @replit/vite-plugin-runtime-error-modal - Development error overlay
- @replit/vite-plugin-cartographer - Replit integration
- @replit/vite-plugin-dev-banner - Development banner

**Routing**: 
- Wouter - Lightweight React router (~1.2KB)

**Google Fonts**: DM Sans, Inter, Architects Daughter, Fira Code, Geist Mono loaded via Google Fonts CDN for typography system.

**Assets**: Static images stored in `attached_assets/stock_images/` directory, imported via Vite aliases (`@assets`).