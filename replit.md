# IT Asset Management System

## Overview

This is a full-stack IT Asset Management System built with a modern web stack. The application allows organizations to track, manage, and monitor their IT assets including laptops, desktops, servers, and other equipment. It features a clean, responsive interface with comprehensive asset tracking capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Build Tool**: Vite for development and build processes

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Request Handling**: Express middleware for parsing and logging
- **Error Handling**: Centralized error handling middleware

### Data Storage
- **Primary Database**: PostgreSQL (configured but using in-memory storage for development)
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Connection**: Neon Database serverless connection
- **Development Storage**: In-memory storage implementation for testing

## Key Components

### Database Schema
The system uses a simple but effective schema with two main entities:
- **Assets**: Core asset tracking with fields for name, type, serial number, model, location, status, purchase date, assignment, and notes
- **Users**: Basic user management for authentication (prepared but not fully implemented)

### API Endpoints
- `GET /api/assets` - List all assets with optional filtering by search, status, or type
- `GET /api/assets/:id` - Get specific asset details
- `POST /api/assets` - Create new asset
- `PUT /api/assets/:id` - Update existing asset (prepared)
- `DELETE /api/assets/:id` - Delete asset (prepared)

### Frontend Components
- **Dashboard**: Main overview page showing asset statistics and management interface
- **Asset Table**: Comprehensive table with search, filtering, and CRUD operations
- **Asset Form Modal**: Reusable form for creating and editing assets
- **Stats Cards**: Visual overview of asset counts and status distribution
- **Header**: Navigation and branding component

## Data Flow

1. **Client Requests**: Frontend makes HTTP requests to `/api/*` endpoints
2. **Server Processing**: Express routes handle requests, validate data using Zod schemas
3. **Data Operations**: Storage layer (currently in-memory) performs CRUD operations
4. **Response**: JSON responses sent back to client
5. **UI Updates**: React Query manages cache invalidation and UI updates

## External Dependencies

### Core Technologies
- **@neondatabase/serverless**: PostgreSQL connection for production
- **drizzle-orm**: Type-safe database operations
- **@tanstack/react-query**: Server state management
- **react-hook-form**: Form handling with validation
- **zod**: Schema validation and type safety

### UI Libraries
- **@radix-ui/***: Accessible UI primitives
- **lucide-react**: Icon library
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management

### Development Tools
- **vite**: Build tool and dev server
- **tsx**: TypeScript execution
- **esbuild**: Production bundling

## Deployment Strategy

### Development
- Vite dev server for frontend with HMR
- Express server with TypeScript execution via tsx
- In-memory storage for rapid development

### Production Build
- Frontend: Vite builds optimized static assets to `dist/public`
- Backend: esbuild bundles server code to `dist/index.js`
- Single Node.js process serves both API and static files

### Database Migration
- Drizzle Kit handles schema migrations
- `npm run db:push` applies schema changes to PostgreSQL
- Environment variable `DATABASE_URL` required for database connection

### Key Architectural Decisions

1. **Monorepo Structure**: Keeps client, server, and shared code in one repository for easier development
2. **Shared Schema**: TypeScript types and Zod schemas shared between client and server for consistency
3. **Development vs Production Storage**: In-memory storage for development, PostgreSQL for production
4. **Component Library**: shadcn/ui provides consistent, accessible components without vendor lock-in
5. **Type Safety**: Full TypeScript coverage with strict configuration for reliability
6. **Modern Tooling**: Vite and esbuild for fast development and optimized production builds