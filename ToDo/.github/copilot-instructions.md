# AI Agent Instructions for ToDoApp

## Project Overview
This is a React + TypeScript application built with Vite, focusing on modern development practices and strict type checking. The project uses SWC for fast refresh and includes comprehensive ESLint configuration.

## Tech Stack
- React 19.x with TypeScript
- Vite 7.x for build tooling
- SWC for Fast Refresh
- ESLint with type-aware configurations
- CSS Modules for styling

## Key Development Workflows

### Development
```bash
npm run dev     # Start development server with HMR
npm run build   # Type-check and build for production
npm run preview # Preview production build locally
npm run lint    # Run ESLint checks
```

### TypeScript Configuration
The project uses a split TypeScript configuration:
- `tsconfig.json` - Root config with references
- `tsconfig.app.json` - Application-specific settings
- `tsconfig.node.json` - Node.js environment settings

## Project Structure
- `/src` - Application source code
  - `App.tsx` - Main application component
  - `main.tsx` - Application entry point
  - `/assets` - Static assets like images
- `/public` - Static files served directly

## Development Conventions

### Type Safety
- Type-aware ESLint rules are enabled
- Strict type checking is enforced
- Avoid using `any` type - prefer explicit typing

### Component Patterns
- Use functional components with hooks
- Utilize TypeScript's strong typing for props and state
- Keep components focused and single-responsibility

### State Management
- Currently using React's built-in state management (useState, useContext)
- Consider component composition before introducing external state libraries

## Common Tasks

### Adding New Components
1. Create component file in appropriate `/src` directory
2. Use TypeScript interfaces for props
3. Export as default if it's the main component in the file

### Styling
- CSS files are imported directly into components
- Use semantic class names
- Consider CSS Modules for component-scoped styles

## Need Help?
- Check `package.json` for available scripts
- Review ESLint configuration in `eslint.config.js`
- TypeScript configurations split between `tsconfig.*.json` files