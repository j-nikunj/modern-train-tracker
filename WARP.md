# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Modern Train Tracker is a Next.js 14 application built with TypeScript, Tailwind CSS, and React. It's a modern take on train tracking applications like "Where Is My Train" with enhanced user experience and contemporary design.

## Common Commands

### Development
```bash
npm run dev          # Start development server at http://localhost:3000
npm run build        # Build production version
npm run start        # Start production server
```

### Code Quality
```bash
npm run lint         # Run ESLint checks
npm run lint:fix     # Auto-fix ESLint issues
npm run type-check   # Run TypeScript type checking
```

### Testing Individual Components
Since this is a UI-focused app, test components individually by:
1. Starting dev server: `npm run dev`
2. Navigate to specific sections using anchors (#search, #pnr, #live)
3. Check responsive behavior at different screen sizes

## Architecture & Structure

### Core Design Patterns

**Component Architecture**: The app follows a simple component-based structure with two main UI components:
- `TrainSearch.tsx`: Handles the main search interface for finding trains between stations
- `QuickActions.tsx`: Provides quick access to PNR status and live train tracking

**Type System**: Comprehensive TypeScript types defined in `src/types/train.ts`:
- `Station`, `TrainRoute`, `TrainClass` for train data
- `TrainStatus`, `PNRStatus`, `Passenger` for tracking functionality
- `SearchParams` for form handling

**Styling Architecture**: Uses a design system approach with Tailwind CSS:
- Custom color palette (primary blue, success green, warning yellow, error red)
- Component classes defined in `globals.css` (`.btn`, `.card`, `.input`)
- Inter font family for modern typography
- 8px grid system with consistent spacing

### State Management
Currently uses local React state with `useState`. Each component manages its own form state:
- Search parameters in `TrainSearch`
- PNR and train numbers in `QuickActions`

### Path Aliases
Configured in `tsconfig.json` for clean imports:
- `@/*` → `./src/*`
- `@/components/*` → `./src/components/*`
- `@/types/*` → `./src/types/*`
- `@/hooks/*`, `@/utils/*`, `@/styles/*` (prepared for future use)

## Development Guidelines

### Adding New Features
1. **API Integration**: The app is prepared for Indian Railway APIs. Add API logic to a new `src/utils/api.ts` file
2. **New Components**: Follow the existing pattern - create in `src/components/` with TypeScript and proper typing
3. **State Management**: For complex state, consider adding React Context or state management library
4. **Routing**: Use Next.js routing - add new pages in `src/pages/`

### Styling Conventions
- Use existing Tailwind component classes (`.btn-primary`, `.card`, `.input`) for consistency
- Follow the established color system (primary, success, warning, error)
- Maintain responsive design with `md:` prefixes for larger screens
- Use Lucide React icons for consistency

### TypeScript Patterns
- Always define proper interfaces for data structures
- Use strict TypeScript settings (enabled in config)
- Prefer functional components with proper typing for props
- Use type-safe event handlers

### Current Limitations
- No backend/API integration yet (prepared for future implementation)  
- No routing beyond single page (prepared for expansion)
- No state persistence (localStorage integration planned)
- No testing setup (consider adding Jest/RTL for component testing)

## Key Dependencies

**Framework Stack**:
- Next.js 14 with TypeScript
- React 18 with strict mode
- Tailwind CSS with forms plugin

**UI Libraries**:
- Headless UI for accessible components
- Lucide React for icons
- Date-fns for date handling

**Development Tools**:
- ESLint with TypeScript rules
- Prettier with Tailwind plugin
- TypeScript strict mode enabled
