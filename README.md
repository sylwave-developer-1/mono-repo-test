# Imagination Monorepo

A monorepo containing multiple applications with shared components and configuration.

## Structure

```
Imagination/
├── apps/
│   ├── sys-design-prep/     # System Design Learning Platform
│   └── text-story/          # Text Story Application
├── packages/
│   └── common/              # Shared components and utilities
└── package.json             # Root package.json with workspaces
```

## Apps

### SysDesignPrep
A comprehensive platform for practicing system design problems for technical interviews.

### Text Story
A text-based story application (placeholder).

## Common Package

The `@imagination/common` package contains:
- **Configurable Components**: Landing page, auth forms, navbar
- **Theme System**: Dynamic color theming via configuration
- **Type Definitions**: Shared TypeScript types
- **Utilities**: Configuration loading and helpers

## Configuration

Each app uses a configuration file (`app1Config.json`) that defines:
- **Theme Colors**: Primary and secondary color palettes
- **Content**: Landing page text, auth form labels
- **Navigation**: Routes for before/after login states
- **Branding**: App name, logos, and styling

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Build all packages:
```bash
npm run build
```

3. Start development servers:
```bash
npm run dev
```

4. Run linting:
```bash
npm run lint
```

## Development

### Adding New Apps
1. Create a new directory in `apps/`
2. Add the app to the workspaces in root `package.json`
3. Use `@imagination/common` for shared components

### Modifying Common Components
1. Edit components in `packages/common/src/`
2. Build the common package: `npm run build --workspace=@imagination/common`
3. Changes will be reflected in all apps

### Configuration Management
- Update `packages/common/src/config/app1Config.json` for default config
- Copy to `apps/*/public/config/` for app-specific overrides
- Components automatically load configuration at runtime

## Technology Stack

- **Monorepo**: Turbo + npm workspaces
- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **TypeScript**: Full type safety

## Deployment

Each app can be deployed independently:
- **SysDesignPrep**: Docker + Kubernetes ready
- **Text Story**: Standard Vite build process

## Contributing

1. Make changes to common components in `packages/common/`
2. Test changes across all apps
3. Update configuration as needed
4. Follow the established patterns for consistency
# mono-repo-test
