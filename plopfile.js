export default function (plop) {
  // Add handlebars helpers
  plop.setHelper("eq", (a, b) => a === b);
  plop.setHelper("ne", (a, b) => a !== b);

  // Component generator
  plop.setGenerator("component", {
    description: "Create a new component in shared-components",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "What is the component name?",
        validate: (value) => {
          if (/.+/.test(value)) {
            return true;
          }
          return "Component name is required";
        },
      },
      {
        type: "confirm",
        name: "hasStory",
        message: "Do you want to create a Storybook story?",
        default: true,
      },
      {
        type: "confirm",
        name: "hasTest",
        message: "Do you want to create a test file?",
        default: true,
      },
    ],
    actions: (data) => {
      const actions = [
        {
          type: "add",
          path: "packages/shared-components/src/components/{{pascalCase name}}/{{pascalCase name}}.tsx",
          templateFile: "tools/plop-templates/component.tsx.hbs",
        },
        {
          type: "add",
          path: "packages/shared-components/src/components/{{pascalCase name}}/index.ts",
          templateFile: "tools/plop-templates/index.ts.hbs",
        },
      ];

      if (data.hasStory) {
        actions.push({
          type: "add",
          path: "packages/shared-components/src/components/{{pascalCase name}}/{{pascalCase name}}.stories.tsx",
          templateFile: "tools/plop-templates/story.tsx.hbs",
        });
      }

      if (data.hasTest) {
        actions.push({
          type: "add",
          path: "packages/shared-components/src/components/{{pascalCase name}}/{{pascalCase name}}.test.tsx",
          templateFile: "tools/plop-templates/test.tsx.hbs",
        });
      }

      return actions;
    },
  });

  // Hook generator
  plop.setGenerator("hook", {
    description: "Create a new custom hook in shared-store",
    prompts: [
      {
        type: "input",
        name: "name",
        message: 'What is the hook name (without "use" prefix)?',
        validate: (value) => {
          if (/.+/.test(value)) {
            return true;
          }
          return "Hook name is required";
        },
      },
      {
        type: "confirm",
        name: "hasTest",
        message: "Do you want to create a test file?",
        default: true,
      },
    ],
    actions: (data) => {
      const actions = [
        {
          type: "add",
          path: "packages/shared-store/src/hooks/use{{pascalCase name}}.ts",
          templateFile: "tools/plop-templates/hook.ts.hbs",
        },
      ];

      if (data.hasTest) {
        actions.push({
          type: "add",
          path: "packages/shared-store/src/hooks/use{{pascalCase name}}.test.ts",
          templateFile: "tools/plop-templates/hook-test.ts.hbs",
        });
      }

      return actions;
    },
  });

  // Store slice generator
  plop.setGenerator("store-slice", {
    description: "Create a new store slice in shared-store",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "What is the store slice name?",
        validate: (value) => {
          if (/.+/.test(value)) {
            return true;
          }
          return "Store slice name is required";
        },
      },
    ],
    actions: [
      {
        type: "add",
        path: "packages/shared-store/src/slices/{{camelCase name}}Slice.ts",
        templateFile: "tools/plop-templates/store-slice.ts.hbs",
      },
    ],
  });

  // Remote app generator
  plop.setGenerator("remote-app", {
    description: "Create a new remote microfrontend app",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "What is the remote app name?",
        validate: (value) => {
          if (/.+/.test(value)) {
            return true;
          }
          return "App name is required";
        },
      },
      {
        type: "input",
        name: "port",
        message: "What port should this app run on?",
        default: "3003",
        validate: (value) => {
          const port = Number.parseInt(value);
          if (port >= 3000 && port <= 9999) {
            return true;
          }
          return "Port must be between 3000 and 9999";
        },
      },
    ],
    actions: [
      {
        type: "addMany",
        destination: "apps/{{kebabCase name}}",
        templateFiles: "tools/plop-templates/remote-app/**/*",
        base: "tools/plop-templates/remote-app/",
      },
    ],
  });

  // Page generator
  plop.setGenerator("page", {
    description: "Create a new page component",
    prompts: [
      {
        type: "list",
        name: "app",
        message: "Which app should this page be created in?",
        choices: ["host", "remote1"],
      },
      {
        type: "input",
        name: "name",
        message: "What is the page name?",
        validate: (value) => {
          if (/.+/.test(value)) {
            return true;
          }
          return "Page name is required";
        },
      },
    ],
    actions: [
      {
        type: "add",
        path: "apps/{{app}}/src/pages/{{pascalCase name}}/{{pascalCase name}}.tsx",
        templateFile: "tools/plop-templates/page.tsx.hbs",
      },
      {
        type: "add",
        path: "apps/{{app}}/src/pages/{{pascalCase name}}/index.ts",
        templateFile: "tools/plop-templates/page-index.ts.hbs",
      },
    ],
  });
}
