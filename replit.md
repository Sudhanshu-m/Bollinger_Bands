# Chart Analysis Application

## Overview

This is a full-stack web application built for financial chart analysis, specifically focusing on cryptocurrency trading data visualization. The application features a React frontend with TypeScript, an Express.js backend, and PostgreSQL database integration. It implements advanced charting capabilities with technical indicators like Bollinger Bands, using a modern tech stack optimized for financial data visualization and analysis.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with CSS custom properties for theming, featuring a dark mode design optimized for financial applications
- **State Management**: TanStack Query (React Query) for server state management and data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Charting**: KLineCharts library for professional financial chart rendering with OHLCV (Open, High, Low, Close, Volume) data visualization

### Backend Architecture
- **Framework**: Express.js with TypeScript for type-safe server development
- **Database ORM**: Drizzle ORM for type-safe database operations and schema management
- **Development Setup**: Dual storage implementation with in-memory storage for development and PostgreSQL for production
- **API Design**: RESTful API structure with centralized route registration and error handling middleware
- **Build System**: ESBuild for efficient server-side bundling and deployment

### Data Storage Solutions
- **Primary Database**: PostgreSQL with connection via Neon Database serverless driver
- **Schema Management**: Drizzle Kit for database migrations and schema synchronization
- **Development Storage**: In-memory storage implementation for rapid development and testing
- **Session Management**: Connect-pg-simple for PostgreSQL-backed session storage

### Authentication and Authorization
- **User Management**: Schema includes user authentication with username/password fields
- **Session Handling**: Express session middleware configured for secure session management
- **Database Integration**: User storage interface designed for scalable authentication patterns

### Technical Indicators and Analysis
- **Bollinger Bands Calculator**: Custom implementation supporting multiple moving average types (SMA, EMA, WMA)
- **Data Sources**: Flexible source selection (close, open, high, low, hl2, hlc3, ohlc4)
- **Chart Customization**: Comprehensive styling options for technical indicators including colors, line styles, and opacity controls
- **Real-time Updates**: State management for dynamic indicator recalculation and chart updates

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Advanced server state management with caching, background updates, and optimistic updates
- **drizzle-orm & drizzle-zod**: Type-safe ORM with automatic TypeScript schema generation and Zod validation integration
- **@neondatabase/serverless**: Serverless PostgreSQL driver optimized for edge environments

### UI and Styling
- **@radix-ui/***: Comprehensive set of accessible, unstyled UI primitives for building design systems
- **tailwindcss**: Utility-first CSS framework with custom configuration for financial application theming
- **class-variance-authority**: Type-safe variant API for component styling patterns
- **lucide-react**: Modern icon library with consistent design and tree-shaking support

### Development and Build Tools
- **vite**: Fast build tool with HMR, optimized for modern web development
- **tsx**: TypeScript execution engine for development server
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development tools for enhanced debugging and error handling

### Chart and Data Visualization
- **klinecharts**: Professional financial charting library for candlestick and technical analysis
- **date-fns**: Modern date utility library for timestamp formatting and manipulation
- **embla-carousel-react**: Touch-friendly carousel component for responsive chart controls

### Form and Validation
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Validation resolvers for integration with schema validation libraries
- **zod**: TypeScript-first schema validation for runtime type safety