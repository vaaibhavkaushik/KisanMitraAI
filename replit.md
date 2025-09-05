# Overview

Smart Kisan Mitra is a full-stack agricultural technology platform designed to support farmers with digital tools for modern farming. The application provides crop disease detection through image analysis, marketplace functionality for buying/selling crops, government scheme information, mandi (market) rate tracking, and emergency helpline services. Built with a React frontend, Node.js/Express backend, and PostgreSQL database, the platform aims to bridge the gap between traditional farming practices and modern technology.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives for consistent, accessible interface components
- **Styling**: Tailwind CSS with a custom design system including CSS variables for theming (light/dark mode support)
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and API data caching
- **Form Handling**: React Hook Form with Zod validation schemas for type-safe form management

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful API design with centralized route registration
- **Error Handling**: Global error middleware with structured error responses
- **Request Logging**: Custom middleware for API request/response logging
- **Development**: Hot reload support with Vite integration for development mode

## Database Architecture
- **Database**: PostgreSQL as the primary data store
- **ORM**: Drizzle ORM for type-safe database operations and migrations
- **Connection**: Neon Database serverless PostgreSQL for cloud hosting
- **Schema Design**: Relational schema with tables for users, crop listings, disease analyses, and price alerts
- **Validation**: Drizzle-Zod integration for runtime schema validation

## Authentication System
- **Provider**: Firebase Authentication for user management
- **Strategy**: Email/password authentication with Firebase user tokens
- **Context**: React context provider for authentication state management
- **User Data**: Dual storage with Firebase for auth and local database for profile information

## File Upload & Storage
- **Service**: Firebase Storage for image uploads and static assets
- **Use Cases**: Crop images for disease detection and marketplace listings
- **Integration**: Direct client-side uploads with downloadable URLs stored in database

## Development Environment
- **Storage Abstraction**: In-memory storage implementation for development with interface for easy database swapping
- **Hot Reload**: Vite middleware integration for seamless development experience
- **Type Safety**: Shared TypeScript schemas between frontend and backend via `/shared` directory

# External Dependencies

## Core Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting for production data storage
- **Firebase**: Complete authentication and file storage solution
- **Vercel/Railway**: Likely deployment platform (inferred from build configuration)

## Frontend Libraries
- **Radix UI**: Headless UI components for accessibility and consistent behavior
- **Embla Carousel**: Carousel/slider functionality for image galleries
- **Lucide React**: Icon library for consistent iconography
- **Date-fns**: Date manipulation and formatting utilities

## Backend Dependencies
- **Connect-pg-simple**: PostgreSQL session store for Express sessions (though Firebase auth is primary)
- **Express**: Web framework for API endpoints and middleware
- **Drizzle Kit**: Database migration and schema management tooling

## Development Tools
- **Vite**: Modern build tool with hot module replacement
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Type safety across the entire application stack