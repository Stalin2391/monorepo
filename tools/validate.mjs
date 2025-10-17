#!/usr/bin/env node

/**
 * CoreHub Project Validation Script
 *
 * This script validates the monorepo setup and ensures all components
 * are correctly configured and working.
 */

import { execSync } from "child_process";
import { existsSync, readFileSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";

class ProjectValidator {
  constructor(rootPath = process.cwd()) {
    this.results = [];
    this.rootPath = rootPath;
  }

  /**
   * Run a command and return the result
   */
  runCommand(command, cwd) {
    try {
      const output = execSync(command, {
        cwd: cwd || this.rootPath,
        encoding: "utf8",
        stdio: "pipe",
      });
      return { success: true, output: output.trim() };
    } catch (error) {
      return {
        success: false,
        output: error instanceof Error ? error.message : "Unknown error",
      };
    }
  }

  /**
   * Check if a file exists
   */
  fileExists(filePath) {
    return existsSync(join(this.rootPath, filePath));
  }

  /**
   * Read and parse JSON file
   */
  readJsonFile(filePath) {
    try {
      const content = readFileSync(join(this.rootPath, filePath), "utf8");
      return JSON.parse(content);
    } catch {
      return null;
    }
  }

  /**
   * Validate project structure
   */
  validateProjectStructure() {
    const requiredFiles = [
      "package.json",
      "biome.json",
      ".stylelintrc.json",
      "commitlint.config.js",
      "plopfile.ts",
      "tsconfig.base.json",
      "README.md",
    ];

    const requiredDirs = [
      "apps",
      "packages",
      "tools/plop-templates",
      "apps/host",
      "apps/remote1",
      "packages/shared-components",
      "packages/shared-store",
    ];

    const missingFiles = requiredFiles.filter((file) => !this.fileExists(file));
    const missingDirs = requiredDirs.filter((dir) => !this.fileExists(dir));

    if (missingFiles.length === 0 && missingDirs.length === 0) {
      this.results.push({
        name: "Project Structure",
        success: true,
        message: "All required files and directories exist",
      });
    } else {
      this.results.push({
        name: "Project Structure",
        success: false,
        message: "Missing required files or directories",
        details: [
          ...missingFiles.map((f) => `Missing file: ${f}`),
          ...missingDirs.map((d) => `Missing directory: ${d}`),
        ],
      });
    }
  }

  /**
   * Validate workspace configuration
   */
  validateWorkspaceConfig() {
    const packageJson = this.readJsonFile("package.json");

    if (!packageJson) {
      this.results.push({
        name: "Workspace Configuration",
        success: false,
        message: "Could not read root package.json",
      });
      return;
    }

    const hasWorkspaces = packageJson.workspaces && packageJson.workspaces.length > 0;
    const hasScripts = packageJson.scripts && Object.keys(packageJson.scripts).length > 0;
    const hasDevDeps =
      packageJson.devDependencies && Object.keys(packageJson.devDependencies).length > 0;

    if (hasWorkspaces && hasScripts && hasDevDeps) {
      this.results.push({
        name: "Workspace Configuration",
        success: true,
        message: "Workspace is properly configured",
      });
    } else {
      const issues = [];
      if (!hasWorkspaces) issues.push("Missing workspace configuration");
      if (!hasScripts) issues.push("Missing npm scripts");
      if (!hasDevDeps) issues.push("Missing dev dependencies");

      this.results.push({
        name: "Workspace Configuration",
        success: false,
        message: "Workspace configuration issues found",
        details: issues,
      });
    }
  }

  /**
   * Validate applications
   */
  validateApplications() {
    const apps = ["host", "remote1"];

    for (const app of apps) {
      const appPath = `apps/${app}`;
      const requiredFiles = [
        "package.json",
        "rsbuild.config.ts",
        "tsconfig.json",
        "src/index.tsx",
        "src/App.tsx",
        "public/index.html",
      ];

      const missingFiles = requiredFiles.filter((file) => !this.fileExists(`${appPath}/${file}`));

      if (missingFiles.length === 0) {
        this.results.push({
          name: `Application: ${app}`,
          success: true,
          message: `${app} application is properly structured`,
        });
      } else {
        this.results.push({
          name: `Application: ${app}`,
          success: false,
          message: `${app} application has missing files`,
          details: missingFiles.map((f) => `Missing: ${appPath}/${f}`),
        });
      }
    }
  }

  /**
   * Validate packages
   */
  validatePackages() {
    const packages = ["shared-components", "shared-store"];

    for (const pkg of packages) {
      const pkgPath = `packages/${pkg}`;
      const requiredFiles = ["package.json", "tsconfig.json", "src/index.ts"];

      const missingFiles = requiredFiles.filter((file) => !this.fileExists(`${pkgPath}/${file}`));

      if (missingFiles.length === 0) {
        this.results.push({
          name: `Package: ${pkg}`,
          success: true,
          message: `${pkg} package is properly structured`,
        });
      } else {
        this.results.push({
          name: `Package: ${pkg}`,
          success: false,
          message: `${pkg} package has missing files`,
          details: missingFiles.map((f) => `Missing: ${pkgPath}/${f}`),
        });
      }
    }
  }

  /**
   * Validate linting configuration
   */
  validateLintingSetup() {
    // Check if config files exist
    const biomeConfig = this.fileExists("biome.json");
    const stylelintConfig = this.fileExists(".stylelintrc.json");

    // Check if commands are available
    const biomeResult = this.runCommand("npx biome --version");
    const stylelintResult = this.runCommand("npx stylelint --version");

    if (biomeConfig && stylelintConfig && biomeResult.success && stylelintResult.success) {
      this.results.push({
        name: "Linting Setup",
        success: true,
        message: "Biome and StyleLint are properly configured",
      });
    } else {
      const issues = [];
      if (!biomeConfig) issues.push("Missing biome.json configuration");
      if (!stylelintConfig) issues.push("Missing .stylelintrc.json configuration");
      if (!biomeResult.success) issues.push("Biome not available");
      if (!stylelintResult.success) issues.push("StyleLint not available");

      this.results.push({
        name: "Linting Setup",
        success: false,
        message: "Linting configuration issues found",
        details: issues,
      });
    }
  }

  /**
   * Validate TypeScript configuration
   */
  validateTypeScriptSetup() {
    const baseConfig = this.readJsonFile("tsconfig.base.json");

    if (!baseConfig) {
      this.results.push({
        name: "TypeScript Setup",
        success: false,
        message: "Base TypeScript configuration not found",
      });
      return;
    }

    // Check if TypeScript can compile
    const typeCheckResult = this.runCommand("pnpm run type-check");

    if (typeCheckResult.success) {
      this.results.push({
        name: "TypeScript Setup",
        success: true,
        message: "TypeScript configuration is valid",
      });
    } else {
      this.results.push({
        name: "TypeScript Setup",
        success: false,
        message: "TypeScript configuration has issues",
        details: [typeCheckResult.output],
      });
    }
  }

  /**
   * Run all validations
   */
  async validate() {
    console.log("🔍 Running CoreHub Project Validation...\n");

    this.validateProjectStructure();
    this.validateWorkspaceConfig();
    this.validateApplications();
    this.validatePackages();
    this.validateLintingSetup();
    this.validateTypeScriptSetup();

    return this.results;
  }

  /**
   * Print results
   */
  printResults() {
    const successCount = this.results.filter((r) => r.success).length;
    const totalCount = this.results.length;

    console.log(`\n📊 Validation Results: ${successCount}/${totalCount} passed\n`);

    for (const result of this.results) {
      const icon = result.success ? "✅" : "❌";
      const status = result.success ? "PASS" : "FAIL";

      console.log(`${icon} ${result.name}: ${status}`);
      console.log(`   ${result.message}`);

      if (result.details && result.details.length > 0) {
        result.details.forEach((detail) => {
          console.log(`   - ${detail}`);
        });
      }
      console.log("");
    }

    if (successCount === totalCount) {
      console.log("🎉 All validations passed! Your CoreHub monorepo is ready for development.");
    } else {
      console.log("⚠️  Some validations failed. Please address the issues above.");
      process.exit(1);
    }
  }
}

// Run validation if called directly
const currentFileUrl = fileURLToPath(import.meta.url);
const isMainModule = process.argv[1] === currentFileUrl;

if (isMainModule) {
  const validator = new ProjectValidator();
  validator
    .validate()
    .then(() => {
      validator.printResults();
    })
    .catch((error) => {
      console.error("❌ Validation failed:", error.message);
      process.exit(1);
    });
}
