import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import { pluginTypeCheck } from "@rsbuild/plugin-type-check";

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginTypeCheck(),
    pluginModuleFederation({
      name: "host",
      remotes: {
        remote1: "remote1@http://localhost:3002/remoteEntry.js",
      },
      shared: {
        react: {
          singleton: true,
          eager: true,
        },
        "react-dom": {
          singleton: true,
          eager: true,
        },
        "@mantine/core": {
          singleton: true,
          eager: true,
        },
        "@mantine/hooks": {
          singleton: true,
          eager: true,
        },
        zustand: {
          singleton: true,
          eager: true,
        },
      },
    }),
  ],
  server: {
    port: 3001,
    host: "localhost",
  },
  html: {
    template: "./public/index.html",
    title: "CoreHub Host Application",
  },
  source: {
    entry: {
      index: "./src/bootstrap.tsx",
    },
  },
  output: {
    assetPrefix: "http://localhost:3001/",
    cleanDistPath: true,
  },
  tools: {
    rspack: (config: Record<string, unknown>) => {
      config.resolve = config.resolve || {};
      const resolve = config.resolve as Record<string, unknown>;
      const existingAlias = (resolve.alias as Record<string, unknown>) || {};
      resolve.alias = {
        ...existingAlias,
        "@": "./src",
        "@shared": "../../packages",
      };
      return config;
    },
  },
});
