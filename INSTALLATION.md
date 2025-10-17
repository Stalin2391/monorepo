# CoreHub Installation & Troubleshooting Guide

## 🚀 Quick Installation

### Prerequisites
- **Node.js**: 18.19.0+ (use `.nvmrc` file)
- **pnpm**: 8.15.6+ (recommended package manager)

### Step-by-Step Setup

1. **Install pnpm** (if not already installed):
   ```bash
   npm install -g pnpm@latest
   ```

2. **Clone and setup:**
   ```bash
   git clone <repository-url>
   cd corehub-new
   pnpm run setup
   ```

3. **Start development:**
   ```bash
   pnpm run dev
   ```

## 🔧 Manual Installation (if setup fails)

```bash
# 1. Install dependencies
pnpm install

# 2. Setup git hooks
pnpm run prepare

# 3. Build shared packages
pnpm --filter shared-store run build
pnpm --filter shared-components run build

# 4. Validate setup
pnpm run validate
```

## 🐛 Common Issues & Solutions

### Issue 1: Module Resolution Errors

**Error**: `Cannot find module 'react' or '@mantine/core'`

**Solution**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules packages/*/node_modules apps/*/node_modules
rm pnpm-lock.yaml
pnpm install
```

### Issue 2: TypeScript Compilation Errors

**Error**: JSX/React type errors

**Solution**:
```bash
# Ensure all TypeScript configs are correct
pnpm run type-check
```

If still failing:
1. Check `tsconfig.base.json` has `"jsx": "react-jsx"`
2. Verify React types are installed: `pnpm add -D @types/react @types/react-dom`

### Issue 3: Module Federation Loading Errors

**Error**: Remote modules not loading

**Solution**:
1. Ensure all apps are running on correct ports:
   - Host: http://localhost:3001
   - Remote1: http://localhost:3002

2. Check rsbuild.config.ts remote URLs match running ports

3. Verify shared dependencies versions match

### Issue 4: Biome/Linting Errors

**Error**: Linting failures on commit

**Solution**:
```bash
# Fix automatically
pnpm run lint:fix
pnpm run format

# Or disable temporarily
git commit --no-verify -m "commit message"
```

### Issue 5: Storybook Won't Start

**Error**: Storybook build/start failures

**Solution**:
```bash
# Clear Storybook cache
pnpm --filter shared-components run clean
rm -rf packages/shared-components/.storybook-cache

# Rebuild and restart
pnpm --filter shared-components run build
pnpm run storybook
```

### Issue 6: Port Conflicts

**Error**: `EADDRINUSE` port already in use

**Solution**:
1. Kill processes on ports 3001, 3002, 6006:
   ```bash
   # Windows
   netstat -ano | findstr :3001
   taskkill /PID <PID> /F

   # macOS/Linux  
   lsof -ti:3001 | xargs kill -9
   ```

2. Or change ports in `rsbuild.config.ts` files

### Issue 7: pnpm Workspace Issues

**Error**: Workspace dependencies not resolving

**Solution**:
```bash
# Verify workspace structure
cat pnpm-workspace.yaml

# Reinstall with workspace resolution
pnpm install --prefer-workspace-packages
```

## 🔍 Validation Commands

### Check Project Health
```bash
# Quick validation
pnpm run validate

# Full validation suite
pnpm run validate:full

# Individual checks
pnpm run lint
pnpm run type-check
pnpm run stylelint
```

### Build Verification
```bash
# Build all packages
pnpm run build

# Build individually 
pnpm --filter shared-store run build
pnpm --filter shared-components run build
pnpm --filter host run build
pnpm --filter remote1 run build
```

## 🚑 Emergency Reset

If everything is broken:

```bash
# Nuclear option - reset everything
rm -rf node_modules packages/*/node_modules apps/*/node_modules
rm -rf packages/*/dist apps/*/dist apps/*/.rsbuild
rm pnpm-lock.yaml
rm -rf .husky/_

# Reinstall from scratch
pnpm install
pnpm run prepare
pnpm run build
```

## 🎯 Testing the Setup

### Verify Microfrontend Integration

1. Start all apps: `pnpm run dev`
2. Open host app: http://localhost:3001
3. Navigate to "Remote 1" section
4. Verify shared state works (counter updates)
5. Check browser console for federation logs

### Verify Component Library

1. Start Storybook: `pnpm run storybook`
2. Open: http://localhost:6006
3. Browse components in sidebar
4. Interact with component controls

### Verify Code Generation

```bash
# Test component generation
pnpm run plop component
# Follow prompts, then check generated files

# Test app generation  
pnpm run plop mfe-app
# Follow prompts, verify new app structure
```

## 📞 Getting Help

### Debug Information

When reporting issues, include:

```bash
# System info
node --version
pnpm --version
echo $SHELL

# Project state
pnpm run validate
pnpm list --depth=0
```

### Log Collection

```bash
# Enable verbose logging
DEBUG=* pnpm run dev 2>&1 | tee debug.log

# Check for common issues
grep -i error debug.log
grep -i warning debug.log
```

### Performance Issues

```bash
# Check bundle sizes
pnpm --filter host run build --analyze
pnpm --filter remote1 run build --analyze

# Monitor build times
time pnpm run build
```

## 🔧 Development Tips

### Hot Reload Issues
- Clear browser cache
- Restart dev servers
- Check for TypeScript errors

### State Not Syncing
- Verify Zustand store imports
- Check browser Redux DevTools
- Ensure singleton shared dependencies

### Component Changes Not Reflecting  
- Check file watchers are working
- Restart Storybook
- Clear Storybook cache

---

**Need more help?** Check the main [README.md](./README.md) and [DEVELOPMENT.md](./DEVELOPMENT.md) files.