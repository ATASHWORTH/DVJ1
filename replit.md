# Virtue Journal Application

## Overview

This is a full-stack journaling application focused on virtue-based reflection and personal growth. The application allows users to write daily journal entries centered around specific virtues like compassion, patience, gratitude, and courage. It features a modern, responsive interface with calendar views, search functionality, and data export capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a modern full-stack architecture with clear separation between frontend and backend:

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API endpoints under `/api` prefix
- **Development**: Hot reloading with Vite integration

## Key Components

### Database Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Centralized schema definitions in `shared/schema.ts`
- **Tables**: 
  - `journal_entries`: Core journaling data with date, virtue, content, and metadata
  - `users`: User authentication (basic structure in place)
- **Migrations**: Managed through Drizzle Kit

### Storage Implementation
- **Interface**: `IStorage` abstraction for data operations
- **Current Implementation**: PostgreSQL database storage (`DatabaseStorage`) with Drizzle ORM
- **Database**: Neon PostgreSQL serverless with persistent storage
- **Migration**: Automatically managed through Drizzle Kit

### UI Components
- **Design System**: shadcn/ui components with iOS-inspired styling
- **Key Views**:
  - Journal Editor with virtue selection and writing interface
  - Calendar View for date-based navigation
  - Search View with filtering capabilities
  - Settings View with export functionality
- **Responsive Design**: Mobile-first approach with adaptive layouts

### Virtue System
- **7-Day Virtue Cycle**: Based on theological and cardinal virtues assigned by day of week
- **Cardinal Virtues**: Prudence (Mon), Justice (Tue), Fortitude (Wed), Temperance (Thu)
- **Theological Virtues**: Faith (Fri), Hope (Sat), Charity/Love (Sun)
- **Features**: Each virtue includes description, daily practices, scripture references, and unique colors
- **Auto-Assignment**: Virtue automatically selected based on current day of week
- **Manual Override**: Users can select different virtue if desired

## Data Flow

1. **Entry Creation**: User selects a virtue and writes content in the journal editor
2. **Validation**: Client-side validation using Zod schemas from shared directory
3. **API Communication**: RESTful endpoints handle CRUD operations
4. **State Management**: TanStack Query manages caching and synchronization
5. **Storage**: Current implementation uses in-memory storage with UUID generation

### API Endpoints
- `GET /api/journal-entries` - Fetch all entries
- `GET /api/journal-entries/:date` - Fetch specific entry by date
- `POST /api/journal-entries` - Create or update entry
- `DELETE /api/journal-entries/:date` - Delete entry (planned)

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React with TypeScript support
- **Component Library**: Radix UI primitives with shadcn/ui styling
- **State Management**: TanStack Query for server state
- **Styling**: Tailwind CSS with custom theming
- **Icons**: Font Awesome icons
- **Date Handling**: date-fns for date manipulation

### Backend Dependencies
- **Server**: Express.js with TypeScript
- **Database**: Drizzle ORM with Neon Database serverless PostgreSQL
- **Validation**: Zod for schema validation
- **Session Management**: connect-pg-simple for PostgreSQL sessions (configured)

### Development Tools
- **Build**: Vite for frontend, esbuild for backend
- **Type Checking**: TypeScript with strict configuration
- **Code Quality**: ESLint and Prettier (implied by setup)
- **Development**: tsx for TypeScript execution in development

## Deployment Strategy

### Production Build
- **Frontend**: Vite builds to `dist/public` directory
- **Backend**: esbuild bundles server code to `dist/index.js`
- **Static Serving**: Express serves built frontend files in production

### Environment Configuration
- **Database**: Uses `DATABASE_URL` environment variable
- **Development**: Separate development and production modes
- **Replit Integration**: Specific plugins and configurations for Replit deployment

### Key Scripts
- `npm run dev`: Development mode with hot reloading
- `npm run build`: Production build for both frontend and backend
- `npm run start`: Production server startup
- `npm run db:push`: Database schema deployment

### Architectural Decisions

**Database Choice**: PostgreSQL with Drizzle ORM was chosen for type safety and modern TypeScript integration. The serverless Neon Database provides scalability without infrastructure management.

**State Management**: TanStack Query handles server state management, reducing complexity compared to Redux while providing excellent caching and synchronization features.

**Component Architecture**: shadcn/ui provides a consistent design system with accessibility built-in, while allowing customization through Tailwind CSS.

**API Design**: RESTful design with clear endpoint structure makes the API intuitive and easy to extend.

**Development Experience**: The combination of Vite, TypeScript, and hot reloading provides fast development cycles with type safety throughout the stack.