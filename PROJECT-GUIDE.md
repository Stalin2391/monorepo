# CoreHub Monorepo Project Guide

## Table of Contents
1. [Project Overview](#project-overview)
2. [Why This Setup?](#why-this-setup)
3. [Step-by-Step: How to Create This Project](#step-by-step-how-to-create-this-project)
4. [How to Use the Project](#how-to-use-the-project)
5. [Key Features & Tools](#key-features--tools)
6. [Development Workflow](#development-workflow)
7. [Troubleshooting & Tips](#troubleshooting--tips)

---

## Project Overview

This monorepo demonstrates a modern microfrontend architecture using:
- **RSBuild** with **Module Federation 2.0** for microfrontends
- **Mantine UI** for React components
- **Zustand** for state management
- **Storybook** for component documentation
- **Biome** for linting/formatting
- **Plop.js** for code generation
- **Commitlint** & **Husky** for commit validation
- **pnpm** for fast, workspace-aware package management

It contains:
- `apps/host`: The main host application
- `apps/remote1`: A remote microfrontend
- `packages/shared-components`: Shared UI components
- `packages/shared-store`: Shared Zustand store

---

## Why This Setup?

- **Microfrontends**: Enables independent deployment and scaling of app features
- **Shared UI & State**: Promotes code reuse and consistency
- **Fast Monorepo Tooling**: pnpm workspaces, TypeScript project references, and modern build tools
- **Developer Experience**: Storybook, Biome, and Plop.js speed up development and enforce quality
- **Future-Proof**: Uses latest stable versions and best practices for 2025

---

## Step-by-Step: How to Create This Project

### 1. Initialize the Monorepo
```bash
mkdir corehub-new && cd corehub-new
pnpm init -y
```

### 2. Set Up pnpm Workspaces
Create `pnpm-workspace.yaml`:
```yaml
packages:
  - apps/*
  - packages/*
```

### 3. Create Project Structure
```bash
mkdir -p apps/host apps/remote1 packages/shared-components packages/shared-store
```

### 4. Add Core Dependencies
Install RSBuild, Mantine, Zustand, Storybook, Biome, Plop, etc. in the root and relevant packages:
```bash
pnpm add -w @rsbuild/core @rsbuild/plugin-react @rsbuild/plugin-type-check @module-federation/rsbuild-plugin
pnpm add -w @mantine/core @mantine/hooks @mantine/notifications zustand
pnpm add -w @storybook/react-vite @storybook/addon-essentials @storybook/addon-interactions
pnpm add -w @biomejs/biome plop husky lint-staged commitlint
```

### 5. Configure RSBuild for Host & Remote
- Add `rsbuild.config.ts` in each app with Module Federation setup
- Expose and consume remotes as needed

### 6. Create Shared Packages
- `shared-components`: Export Mantine-based React components
- `shared-store`: Export Zustand store hooks

### 7. Set Up Storybook
- Configure Storybook in `shared-components` with Vite
- Add stories for each component

### 8. Add Linting, Formatting, and Git Hooks
- Configure Biome, Stylelint, Commitlint, and Husky in the root

### 9. Add Scripts
- Add scripts in root and each package for `dev`, `build`, `type-check`, `lint`, `storybook`, etc.

### 10. Build Shared Packages
```bash
pnpm --filter @corehub/shared-store run build
pnpm --filter @corehub/shared-components run build
```

---

## How to Use the Project

### Install Dependencies
```bash
pnpm install
```

### Start All Apps
```bash
pnpm run dev
```
- Host: http://localhost:3001
- Remote1: http://localhost:3002

### Run Storybook
```bash
cd packages/shared-components
pnpm run storybook
# Visit http://localhost:6006
```

### Build All
```bash
pnpm run build
```

### Lint, Type-Check, and Test
```bash
pnpm run lint
pnpm run type-check
pnpm run test
```

---

## Key Features & Tools

- **RSBuild + Module Federation**: Microfrontend architecture
- **Mantine UI**: Modern, accessible React components
- **Zustand**: Simple, scalable state management
- **Storybook**: Component-driven development
- **Biome**: Fast, all-in-one linter/formatter
- **Plop.js**: Code generation for components
- **Commitlint & Husky**: Enforce commit message standards
- **pnpm**: Fast, disk-efficient monorepo package manager

---

## Development Workflow

1. **Develop components in shared-components** and document in Storybook
2. **Use Zustand store from shared-store** in both host and remotes
3. **Expose/consume remotes** via Module Federation in RSBuild configs
4. **Run lint/type-check/test** before committing
5. **Use Plop.js** to scaffold new components
6. **Push with valid commit messages** (enforced by Commitlint/Husky)

---

## Troubleshooting & Tips

- **Blank Page/Error?**
  - Ensure all shared packages are built (`pnpm --filter ... run build`)
  - Check Module Federation `shared` config for `eager: true` on all shared libs
  - Make sure all apps are running on correct ports
- **TypeScript Issues?**
  - Check `tsconfig.json` overrides for `noEmit`, `module`, and `moduleResolution`
- **Storybook Not Starting?**
  - Run from `packages/shared-components` and ensure all peer deps are installed
- **PowerShell Script Errors?**
  - Run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`
- **Update All Packages**
  - Use `pnpm update -Lri` to interactively update all dependencies

---

## Summary

This monorepo is a production-ready, scalable foundation for microfrontend React apps with modern tooling. Use it to:
- Build independently deployable features
- Share UI and state across teams
- Maintain high code quality and fast feedback loops
- Onboard new developers quickly with a clear, automated workflow
