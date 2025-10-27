# Multi-Framework Ticket Web App

## Overview

A modern ticket management application built with Vue 3, TypeScript, and Vite. This application was originally a React project that has been successfully converted to Vue 3.

## Tech Stack

- **Frontend Framework**: Vue 3 with Composition API
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: Vue Router (hash mode)
- **State Management**: Pinia
- **UI Components**: Custom Vue components

## Features

- User authentication (signup/login) with session management
- Ticket CRUD operations (Create, Read, Update, Delete)
- Ticket status tracking (Open, In Progress, Closed)
- Dashboard with statistics and pie charts
- Toast notifications for user feedback
- Responsive design with dark mode support
- Protected routes requiring authentication

## Project Structure

```
src/
├── components/          # Reusable Vue components
│   ├── dashboard/      # Dashboard-specific components
│   ├── layout/         # Layout components (Header, Footer, Container)
│   ├── tickets/        # Ticket-related components
│   └── ui/             # UI primitives (Button, Input, Modal, etc.)
├── composables/        # Vue composables (useAuth, useToast)
├── pages/              # Page components
│   ├── Auth/           # Login and Signup pages
│   ├── Dashboard/      # Dashboard page
│   ├── Landing/        # Landing page
│   ├── NotFound/       # 404 page
│   └── Tickets/        # Tickets management page
├── router/             # Vue Router configuration
├── services/           # API services (auth, tickets)
├── stores/             # Pinia stores (auth, toast)
├── utils/              # Utility functions
├── App.vue             # Main app component
├── main.ts             # Application entry point
└── types.ts            # TypeScript type definitions
```

## Recent Changes

- **October 27, 2025**: Successfully converted from React to Vue 3
  - Migrated React components to Vue SFC format
  - Replaced React Context with Pinia stores
  - Converted React Router to Vue Router with hash history
  - Updated build configuration for Vue
  - Maintained all existing features and functionality

## Development

The app uses Vite dev server running on port 5000 with HMR (Hot Module Replacement) enabled.

### Available Scripts

- `npm run dev` - Start development server on port 5000
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Data Storage

Currently uses localStorage for:

- User authentication (mock implementation)
- Ticket data persistence
- Session management

## Deployment

Configured for Replit autoscale deployment with:

- Build command: `npm run build`
- Run command: `npx vite preview --host 0.0.0.0 --port 5000`
