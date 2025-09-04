# Overview

DreamMachine AI is a modern React.js web application that transforms movie scripts into visual storyboards using artificial intelligence. The application provides a comprehensive suite of tools for content creators, including AI-powered script analysis, storyboard generation, rough animation previews, and export capabilities in multiple formats (PDF, GIF, MP4). Built with a focus on professional animation workflows, the platform serves filmmakers, animators, and creative professionals looking to accelerate their pre-production process.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React.js with TypeScript for type safety and developer experience
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Shadcn/ui components built on Radix UI primitives for accessibility and customization
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Animations**: Framer Motion for smooth transitions and professional animations throughout the application
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js for the web server
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful API structure with `/api` prefix for all endpoints
- **Development**: TSX for running TypeScript directly in development
- **Production**: ESBuild for bundling the server code

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: PostgreSQL-based session storage using connect-pg-simple
- **Development Storage**: In-memory storage implementation for development/testing

## Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL store
- **User Schema**: Simple username/password authentication system
- **Security**: Secure session handling with HTTP-only cookies

## Design System and Theming
- **Theme**: Dark theme with custom midnight purple and neon orange accent colors
- **Typography**: Manrope and Satoshi fonts for modern, professional appearance
- **Components**: Comprehensive UI component library with consistent styling
- **Responsive Design**: Mobile-first approach with Tailwind CSS breakpoints

# External Dependencies

## Core Runtime and Frameworks
- **React 18**: Modern React with concurrent features
- **Express.js**: Web application framework for Node.js
- **TypeScript**: Type safety across frontend and backend

## Database and ORM
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database operations and migrations
- **Drizzle Zod**: Schema validation integration

## UI and Styling
- **Radix UI**: Accessible component primitives for complex UI patterns
- **Tailwind CSS**: Utility-first CSS framework
- **Shadcn/ui**: Pre-built component library built on Radix UI
- **Framer Motion**: Animation library for smooth transitions and interactions

## Development and Build Tools
- **Vite**: Fast build tool and development server
- **ESBuild**: JavaScript bundler for production builds
- **TSX**: TypeScript execution for development
- **PostCSS**: CSS processing with Autoprefixer

## State Management and Data Fetching
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Hookform Resolvers**: Form validation integration

## Additional Libraries
- **Date-fns**: Date manipulation utilities
- **Embla Carousel**: Carousel component for interactive previews
- **Class Variance Authority**: Type-safe CSS class variants
- **CLSX**: Conditional CSS class utility
- **Wouter**: Lightweight React router
- **CMDK**: Command palette component