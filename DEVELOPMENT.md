# CoreHub Development Guide

## Quick Start

1. **Setup the project:**
   ```bash
   pnpm run setup
   ```

2. **Start development:**
   ```bash
   pnpm run dev
   ```

3. **View applications:**
   - Host: http://localhost:3001
   - Remote1: http://localhost:3002
   - Storybook: `pnpm run storybook` → http://localhost:6006

## Development Workflow

### Creating Components

```bash
pnpm run plop component
```

Choose from:
- **Basic**: Simple component with props
- **Card**: Mantine Card-based component
- **Button**: Custom button with variants
- **Form**: Form component with validation

### Creating Microfrontends

```bash
pnpm run plop mfe-app
```

This creates:
- Complete app structure
- RSBuild configuration with Module Federation
- TypeScript setup
- Package.json with dependencies

### Code Quality

All code is automatically processed through:

- **Biome**: Fast linting and formatting
- **StyleLint**: CSS/SCSS validation
- **TypeScript**: Type checking
- **Commitlint**: Conventional commit validation

### Pre-commit Hooks

Husky automatically runs:
1. `lint-staged` - Lint and format changed files
2. `commitlint` - Validate commit message format

### Commit Message Format

Follow conventional commits:

```
type(scope): description

feat(auth): add user login functionality
fix(ui): resolve button styling issue
docs(readme): update installation instructions
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

## Architecture

### Microfrontend Communication

```javascript
// In any microfrontend
import { useAppStore } from '@corehub/shared-store';

const { count, increment, user } = useAppStore();
```

### Shared Components

```javascript
// Use shared components
import { WelcomeCard, CustomButton } from '@corehub/shared-components';

<WelcomeCard title="Hello" variant="gradient" />
<CustomButton variant="success" onClick={handleClick}>
  Click Me
</CustomButton>
```

### Module Federation Setup

Each microfrontend exposes its main component:

```javascript
// rsbuild.config.ts
exposes: {
  './App': './src/App.tsx',
  './Component': './src/components/MyComponent.tsx'
}
```

Host consumes remotes:

```javascript
// In host app
const RemoteComponent = React.lazy(() => import('remote1/App'));
```

## Validation

### Quick Validation
```bash
npm run validate
```

### Full Validation
```bash
npm run validate:full
```

This runs:
- Linting
- Type checking
- StyleLint
- Tests (when added)

## Debugging

### Build Issues
1. Check `npm run type-check` for TypeScript errors
2. Run `npm run lint` for code quality issues
3. Verify all packages build: `npm run build`

### Module Federation Issues
1. Check port configurations in rsbuild.config.ts
2. Verify exposed/remote modules are correctly named
3. Check shared dependencies versions match

### Development Server Issues
1. Ensure ports are available (3001, 3002, 6006)
2. Check if all dependencies are installed: `npm install`
3. Clear build cache: `npm run clean --workspaces`

## Best Practices

### Component Development
- Create Storybook stories for all components
- Use TypeScript interfaces for props
- Follow Mantine UI patterns
- Add JSDoc comments for complex components

### State Management
- Use Zustand selectors for performance
- Keep shared state minimal
- Use local state for component-specific data

### Styling
- Use Mantine theme system
- Follow CSS-in-JS patterns
- Avoid global styles
- Use StyleLint for CSS validation

### Testing
- Add unit tests for components
- Test microfrontend integration
- Use Storybook for visual testing
- Test shared state interactions

## Troubleshooting

### Common Issues

**Module not found errors:**
```bash
npm install
npm run build --workspace=packages/shared-store
npm run build --workspace=packages/shared-components
```

**Port conflicts:**
- Change ports in rsbuild.config.ts
- Update host remote URLs accordingly

**TypeScript errors:**
- Check tsconfig.json paths
- Verify package types are exported
- Run `npm run type-check`

**Linting failures:**
```bash
npm run lint:fix
npm run format
```

## Resources

- [RSBuild Documentation](https://rsbuild.dev)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)
- [Mantine UI](https://mantine.dev)
- [Zustand](https://github.com/pmndrs/zustand)
- [Biome](https://biomejs.dev)