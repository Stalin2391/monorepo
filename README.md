# CoreHub Monorepo

A modern microfrontend monorepo built with RSBuild, Module Federation 2.0, and a comprehensive development toolkit.

## 🚀 Features

- **Microfrontend Architecture**: Module Federation 2.0 with RSBuild
- **Modern Toolchain**: RSBuild, Biome, TypeScript, React 18
- **UI Library**: Mantine UI components
- **State Management**: Zustand for shared state
- **Code Quality**: Biome linting, StyleLint, Commitlint, Husky
- **Component Development**: Storybook for component documentation
- **Code Generation**: Plop.js templates for consistent scaffolding
- **Monorepo Management**: NPM workspaces

## 📁 Project Structure

```
corehub-new/
├── apps/
│   ├── host/              # Main host application
│   └── remote1/           # Remote microfrontend
├── packages/
│   ├── shared-components/ # Shared UI components with Storybook
│   └── shared-store/      # Shared state management
├── tools/
│   └── plop-templates/    # Code generation templates
├── biome.json             # Biome configuration
├── commitlint.config.js   # Commit message linting
├── plopfile.ts           # Code generation config
├── package.json          # Root workspace config
└── tsconfig.base.json    # Base TypeScript config
```

## 🛠️ Tech Stack

### Core Technologies
- **RSBuild**: Fast build tool with Module Federation 2.0
- **React 18**: Modern React with concurrent features
- **TypeScript**: Type-safe development
- **Mantine UI**: Component library and design system
- **Zustand**: Lightweight state management

### Development Tools
- **Biome**: Fast linter and formatter
- **StyleLint**: CSS/SCSS linting
- **Commitlint**: Conventional commit messages
- **Husky**: Git hooks
- **Storybook**: Component development and documentation
- **Plop.js**: Code generation and scaffolding

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm 8+

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd corehub-new
   pnpm run setup
   ```

2. **Or manual installation:**
   ```bash
   pnpm install
   pnpm run prepare
   ```

### Development

1. **Start all applications:**
   ```bash
   pnpm run dev
   ```

2. **Start individual applications:**
   ```bash
   # Host application (port 3001)
   pnpm --filter host run dev

   # Remote application (port 3002)  
   pnpm --filter remote1 run dev
   ```

3. **Start Storybook:**
   ```bash
   pnpm run storybook
   ```

### Building

```bash
# Build all applications
pnpm run build

# Build individual applications
pnpm --filter host run build
pnpm --filter remote1 run build
```

## 📦 Available Scripts

### Root Scripts
- `pnpm run dev` - Start development servers for all apps
- `pnpm run build` - Build all applications
- `pnpm run lint` - Run Biome linting
- `pnpm run lint:fix` - Fix linting issues
- `pnpm run format` - Format code with Biome
- `pnpm run stylelint` - Run StyleLint
- `pnpm run type-check` - Run TypeScript type checking
- `pnpm run validate` - Run all validation checks
- `pnpm run plop` - Generate code with Plop.js

### Code Generation

Generate new components:
```bash
pnpm run plop component
```

Generate new microfrontend apps:
```bash
pnpm run plop mfe-app
```

Generate new packages:
```bash
pnpm run plop package
```

## 🏗️ Architecture

### Microfrontend Setup

The project uses **Module Federation 2.0** with RSBuild:

- **Host App** (`apps/host`): Main shell application running on port 3001
- **Remote Apps** (`apps/remote1`): Independent microfrontends running on port 3002+

### Shared Dependencies

Key dependencies are shared between microfrontends:
- React & React DOM (singleton)
- Mantine UI components (singleton)
- Zustand store (singleton)

### State Management

- **Zustand** for global state management
- Shared store package (`@corehub/shared-store`)
- Optimized selectors for performance

### Component Library

- **Mantine UI** as the base component library
- Custom shared components (`@corehub/shared-components`)
- Storybook for component documentation and testing

## 🔧 Development Workflow

### Creating Components

1. Use Plop.js generator:
   ```bash
   npm run plop component
   ```

2. Follow the prompts to create:
   - Component file with TypeScript
   - Storybook stories (optional)
   - Export from package index

### Adding New Microfrontends

1. Use Plop.js generator:
   ```bash
   npm run plop mfe-app
   ```

2. Configure the host to consume the new remote in `apps/host/rsbuild.config.ts`

### Code Quality

All code is automatically:
- **Linted** with Biome on save and commit
- **Formatted** with Biome
- **Type-checked** with TypeScript
- **Style-linted** for CSS/SCSS
- **Commit-message validated** with conventional commits

## 🧪 Testing & Validation

Run the validation suite:
```bash
pnpm run validate
```

This runs:
- Biome linting
- StyleLint
- TypeScript type checking
- Unit tests (when added)

## 📚 Documentation

- **Storybook**: Component documentation and interactive examples
- **Type Definitions**: Full TypeScript support with exported types
- **Code Comments**: JSDoc comments for better developer experience

## 🚀 Deployment

### Production Build
```bash
pnpm run build
```

### Preview Production Build
```bash
pnpm --filter host run preview
```

## 🤝 Contributing

1. Follow conventional commit messages
2. Ensure all validation passes: `pnpm run validate`
3. Add Storybook stories for new components
4. Update documentation as needed

## 📄 License

MIT License - see LICENSE file for details.