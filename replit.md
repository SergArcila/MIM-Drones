# MIM Drones - Tallahassee Aerial Services Website

## Overview

MIM Drones is a marketing website for a professional drone services company based in Tallahassee, Florida. The site targets real estate agents, construction companies, land owners, and local businesses seeking aerial photography, video, inspections, and mapping services.

The application is a single-page marketing site with a dedicated services/pricing page, contact form functionality with email notifications, and database storage for lead capture.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS v4 with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for scroll-based animations
- **State Management**: TanStack React Query for server state
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: RESTful endpoints under `/api/` prefix
- **Email**: Gmail integration via Google APIs (Replit connector)

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts`
- **Tables**: 
  - `users` - Basic user accounts (prepared for future auth)
  - `contact_submissions` - Lead capture from contact forms

### Project Structure
```
client/           # React frontend
  src/
    components/   # UI components (Hero, Services, Contact, SEO, etc.)
    pages/        # Route pages
      services/   # Individual service detail pages (5 pages)
      blog/       # Blog index and article pages (3 articles)
    hooks/        # Custom React hooks
    lib/          # Utilities and query client
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route definitions
  storage.ts      # Database operations
  gmail.ts        # Email integration
shared/           # Shared code between client/server
  schema.ts       # Drizzle database schema
```

### SEO Architecture
- **SEO Component**: Reusable component for meta tags, canonical URLs
- **JSON-LD Schemas**: LocalBusiness (site-wide) and Service (per-service page)
- **Breadcrumbs**: All service and blog pages include structured breadcrumbs
- **Internal Linking**: Service links grid, blog teasers, footer links
- **Canonical Domain**: https://mimdrones.com (verify before production)

### Key Design Decisions

1. **Monorepo Structure**: Client and server in same repository with shared types
   - Enables type safety across the stack
   - Single deployment unit

2. **Contact Form with Email Notifications**: Form submissions save to database AND trigger email notifications
   - Email failures don't block form submission (graceful degradation)
   - All leads are persisted regardless of email delivery

3. **Component-Based Page Sections**: Each major page section is a separate component
   - Hero, About, Services, Industries, Portfolio, Testimonials, Contact, Footer
   - Enables easy reordering and modification

4. **No Pricing on Main Site**: Pricing details are on a dedicated `/services` page
   - Main site focuses on lead generation via "Get a Quote" CTAs

## External Dependencies

### Third-Party Services
- **PostgreSQL Database**: Required for contact form storage (DATABASE_URL environment variable)
- **Gmail API**: Email notifications via Replit's Google Mail connector
- **Google Fonts**: Inter and Poppins font families

### Key NPM Packages
- `drizzle-orm` / `drizzle-kit`: Database ORM and migrations
- `@tanstack/react-query`: Server state management
- `framer-motion`: Animation library
- `react-hook-form` / `zod`: Form handling and validation
- `googleapis`: Gmail integration
- `express-session` / `connect-pg-simple`: Session management (prepared for auth)

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- Replit connector environment variables for Gmail integration