# Temporary NPM Installation Script

## If pnpm is blocked by PowerShell execution policy:

### Option 1: Fix PowerShell Policy (Recommended)
```powershell
# Run as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Option 2: Use npm temporarily
```bash
# Install dependencies with npm
npm install

# After dependencies are installed, you can use pnpm commands:
npm run dev
npm run build
npm run storybook
```

### Option 3: Use npx pnpm
```bash
# Use npx to run pnpm without global installation
npx pnpm install
npx pnpm run dev
```

### Option 4: Install pnpm via npm
```bash
npm install -g pnpm@latest
# Then try again with pnpm commands
```

Once any of these work, you can proceed with the development workflow!