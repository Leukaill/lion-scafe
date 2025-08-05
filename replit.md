# Overview

Lion's Café & Bakery is a sophisticated restaurant website showcasing an elegant coffee shop and bakery establishment. The application features a modern single-page design with enhanced visual elements including rotating hero images, an interactive phone mockup for the mobile app section, customer testimonials, and a back-to-top button. Built with React and TypeScript, it emphasizes refined visual appeal and exceptional user experience with smooth scrolling navigation and responsive design.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The application follows a modern React architecture using functional components with hooks:

- **Component Structure**: Modular component design with each UI section as a separate component (Navigation, HeroSection, MenuHighlights, etc.)
- **Styling Framework**: Tailwind CSS with custom color scheme and shadcn/ui components for consistent design
- **State Management**: React hooks for local state management and TanStack Query for server state
- **Routing**: Wouter for lightweight client-side routing
- **Type Safety**: Full TypeScript implementation with strict configuration

## Backend Architecture

The backend uses a Node.js Express server with a clean separation of concerns:

- **API Layer**: RESTful endpoints in `server/routes.ts` handling contact form submissions and data retrieval
- **Storage Layer**: Abstract storage interface with in-memory implementation for development
- **Validation**: Zod schemas for request/response validation and type safety
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes

## Data Layer

The application uses a dual approach for data management:

- **Database Schema**: Drizzle ORM with PostgreSQL schema definitions for contacts and users
- **Development Storage**: In-memory storage implementation for local development
- **Validation Layer**: Shared Zod schemas between frontend and backend ensuring type consistency

## Build and Development

- **Build Tool**: Vite for fast development and optimized production builds
- **Development**: Hot module replacement and TypeScript compilation
- **Production**: ESBuild for server bundling and static asset generation
- **Deployment**: Single build command producing both client and server artifacts

# External Dependencies

## UI Framework
- **Radix UI**: Comprehensive component library providing accessible, unstyled components
- **Tailwind CSS**: Utility-first CSS framework for consistent styling
- **shadcn/ui**: Pre-built component system built on top of Radix UI

## Data Management
- **Drizzle ORM**: Type-safe SQL ORM for PostgreSQL database operations
- **TanStack Query**: Server state management with caching and synchronization
- **Zod**: Runtime type validation and schema definition

## Database
- **PostgreSQL**: Primary database configured via Neon serverless
- **Drizzle Kit**: Database migration and schema management tooling

## Development Tools
- **TypeScript**: Static type checking and enhanced developer experience
- **Vite**: Fast build tool with hot module replacement
- **ESBuild**: High-performance bundler for production builds
- **Replit Integration**: Development environment optimizations and tooling