#!/usr/bin/env node

/**
 * CoreHub Project Setup Script
 *
 * This script sets up the CoreHub monorepo for development
 */

import { execSync } from "child_process";
import { existsSync } from "fs";

console.log("🚀 Setting up CoreHub Monorepo...\n");

/**
 * Run command with error handling
 */
function runCommand(command, description) {
  console.log(`📦 ${description}...`);
  try {
    execSync(command, { stdio: "inherit" });
    console.log(`✅ ${description} completed\n`);
    return true;
  } catch (error) {
    console.error(`❌ ${description} failed:`, error.message);
    return false;
  }
}

/**
 * Check if dependencies are installed
 */
function checkDependencies() {
  if (!existsSync("node_modules")) {
    console.log("📦 Installing dependencies...");
    if (!runCommand("pnpm install", "Installing root dependencies")) {
      process.exit(1);
    }
  } else {
    console.log("✅ Dependencies already installed\n");
  }
}

/**
 * Initialize git hooks
 */
function initializeGitHooks() {
  if (!existsSync(".husky/_")) {
    runCommand("pnpm run prepare", "Setting up Git hooks");
  } else {
    console.log("✅ Git hooks already initialized\n");
  }
}

/**
 * Build packages
 */
function buildPackages() {
  console.log("🔨 Building shared packages...");

  // Build shared-store
  if (!runCommand("pnpm --filter shared-store run build", "Building shared-store package")) {
    console.log("⚠️  Shared store build failed, but continuing...\n");
  }

  // Build shared-components
  if (
    !runCommand("pnpm --filter shared-components run build", "Building shared-components package")
  ) {
    console.log("⚠️  Shared components build failed, but continuing...\n");
  }
}

/**
 * Run validation
 */
function runValidation() {
  console.log("🔍 Running project validation...");
  runCommand("pnpm run validate", "Project validation");
}

/**
 * Show next steps
 */
function showNextSteps() {
  console.log("\n🎉 CoreHub Monorepo Setup Complete!\n");

  console.log("📚 Next Steps:");
  console.log("");
  console.log("1. Start development servers:");
  console.log("   pnpm run dev");
  console.log("");
  console.log("2. View Storybook:");
  console.log("   pnpm run storybook");
  console.log("");
  console.log("3. Generate new components:");
  console.log("   pnpm run plop component");
  console.log("");
  console.log("4. Generate new microfrontend:");
  console.log("   pnpm run plop mfe-app");
  console.log("");
  console.log("5. Run linting:");
  console.log("   pnpm run lint:fix");
  console.log("");
  console.log("6. Run full validation:");
  console.log("   pnpm run validate:full");
  console.log("");
  console.log("📖 Check README.md for more information!");
}

/**
 * Main setup function
 */
function setup() {
  checkDependencies();
  initializeGitHooks();
  buildPackages();
  runValidation();
  showNextSteps();
}

// Run setup
setup();
