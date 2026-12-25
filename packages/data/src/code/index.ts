import { Icons } from "@fnc314/packages.design-tokens";
import { type CodeRepoData } from "@fnc314/packages.types";

export const Projects: CodeRepoData[] = [
  {
    name: "ai-job-tracker",
    tech: [
      {
        name: "Kotlin",
        url: "https://kotlinlang.org/",
        designToken: "simple-icons:kotlin" /* Icons.Logos.Tech.Kotlin, */,
        popoverContent: "JetBrains' modern JVM languange",
      },
      {
        name: "Mise",
        url: "https://mise.jdx.dev/",
        designToken: Icons.Logos.Tech.Mise,
        popoverContent: "Development Environment Tool Manager",
      },
      {
        name: "Gemini",
        url: "https://gemini.google.com/",
        designToken: "simple-icons:googlegemini",
        popoverContent: "Google's Forefront AI Models",
      }
    ],
    url: "https://github.com/fnc314/ai-job-tracker",
    siteUrl: "https://ai-job-tracker.fnc314.dev/",
    repo: "fnc314/ai-job-tracker",
    description: `A comprehensive suite of tools to manage the entire job application process, from initial research to final offer acceptance, driven in part by AI assistance.`,
  },
  {
    name: "version-catalogs-builder-gradle-settings-plugin",
    tech: [
      {
        name: "Kotlin",
        url: "https://kotlinlang.org/",
        designToken: "simple-icons:kotlin",
        popoverContent: "JetBrains' modern JVM languange",
      },
      {
        name: "Mise",
        url: "https://mise.jdx.dev/",
        designToken: Icons.Logos.Tech.Mise,
        popoverContent: "Development Environment Tool Manager",
      },
      {
        name: "Gradle",
        url: "https://docs.gradle.org/",
        designToken: "simple-icons:gradle",
        popoverContent: "JVM Build Tool for Java, Kotlin, Android, and more",
      }
    ],
    url: "https://github.com/fnc314/version-catalogs-builder-gradle-settings-plugin",
    siteUrl: "https://version-catalogs-builder-gradle-settings-plugin.fnc314.dev",
    repo: "fnc314/version-catalogs-builder-gradle-settings-plugin",
    description:
      "A convention Gradle Settings plugin orchestrating workspace root auto-discovery, repository defaults, Version Catalog registrations, and composite tool build inclusions across multi-repo and monorepo architectures.",
  },
  {
    name: "project-collections-gradle-settings-plugin",
    tech: [
      {
        name: "Kotlin",
        url: "https://kotlinlang.org/",
        designToken: "simple-icons:kotlin",
        popoverContent: "JetBrains' modern JVM languange",
      },
      {
        name: "Mise",
        url: "https://mise.jdx.dev/",
        designToken: Icons.Logos.Tech.Mise,
        popoverContent: "Development Environment Tool Manager",
      },
      {
        name: "Gradle",
        url: "https://docs.gradle.org/",
        designToken: "simple-icons:gradle",
        popoverContent: "JVM Build Tool for Java, Kotlin, Android, and more",
      }
    ],
    url: "https://github.com/fnc314/project-collections-gradle-settings-plugin",
    siteUrl: "https://project-collections-settings-gradle-plugin.fnc314.dev",
    repo: "fnc314/project-collections-gradle-settings-plugin",
    description:
      "A custom Gradle Settings plugin written in Kotlin that aggressively reduces boilerplate configuration by automating <pre>Settings.include</pre> invocations for deeply nested, multi-module project architectures.",
  },
  {
    name: "gradle-build-viewer",
    tech: [
      {
        name: "Kotlin",
        url: "https://kotlinlang.org/",
        designToken: "simple-icons:kotlin",
        popoverContent: "JetBrains' modern JVM languange",
      },
      {
        name: "Mise",
        url: "https://mise.jdx.dev/",
        designToken: Icons.Logos.Tech.Mise,
        popoverContent: "Development Environment Tool Manager",
      },
      {
        name: "Gradle",
        url: "https://docs.gradle.org/",
        designToken: "simple-icons:gradle",
        popoverContent: "JVM Build Tool for Java, Kotlin, Android, and more",
      }
    ],
    url: "https://github.com/fnc314/gradle-build-viewer",
    siteUrl: "https://gradle-build-viewer.fnc314.dev",
    repo: "fnc314/gradle-build-viewer",
    description:
      "Gradle plugins for self-reporting, aggregating, and serving composite build metadata as JSON.",
  },
  {
    name: "fnc314.github.io",
    tech: [
      {
        name: "Mise",
        url: "https://mise.jdx.dev/",
        designToken: Icons.Logos.Tech.Mise,
        popoverContent: "Development Environment Tool Manager",
      },
      {
        name: "PNPM",
        url: "https://pnpm.io/",
        designToken: "simple-icons:pnpm" /* Icons.Logos.Tech.Pnpm, */,
        popoverContent: "Alternative <pre>Node</pre> package manager",
      },
      {
        name: "Vite",
        url: "https://vite.dev/",
        designToken: "simple-icons:vite" /* Icons.Logos.Tech.Vite, */,
        popoverContent: "Modern JavaScript toolchain based on Rust",
      },
      {
        name: "Lit",
        url: "https://lit.dev/",
        designToken: "simple-icons:lit" /* Icons.Logos.Tech.Lit, */,
        popoverContent: "JavaScript library for building Web Components",
      },
      {
        name: "TypeScript",
        url: "https://typescriptlang.org/",
        designToken: "simple-icons:typescript" /* Icons.Logos.Tech.Typescript, */,
        popoverContent: "Microsoft's modern JavaScript superset language",
      },
      {
        name: "Style Dictionary",
        url: "https://styledictionary.com/",
        designToken: Icons.Logos.Tech.StyleDictionary,
        popoverContent: "NPM Package for generating design tokens from <pre>json</pre> files",
      },
      {
        name: "Material Components",
        url: "https://github.com/material-components/material-web",
        designToken: Icons.Logos.Tech.MaterialDesign,
        popoverContent: "Web Components library adhering to Material Design principles",
      },
      {
        name: "Node",
        url: "https://nodejs.org/",
        designToken: /* "simple-icons:nodedotjs", */ Icons.Logos.Tech.Node,
        popoverContent: "JavaScript Runtime",
      },
      {
        name: "Material Theme Builder",
        url: "https://material-foundation.github.io/material-theme-builder/",
        designToken: Icons.Logos.Tech.MaterialDesign,
        popoverContent: "Online tool to generate Material Theme colors from provided images",
      },
      {
        name: "HTML",
        url: "https://developer.mozilla.org/",
        designToken: /* "simple-icons:html5", */ Icons.Logos.Tech.Web.Html,
        popoverContent: "HTML5 for templates",
      },
      {
        name: "CSS",
        url: "https://developer.mozilla.org/",
        designToken: /* "simple-icons:css3", */ Icons.Logos.Tech.Web.Css,
        popoverContent: "CSS for styles",
      },
      {
        name: "Prettier",
        url: "https://prettier.io/",
        designToken: "simple-icons:prettier" /* Icons.Logos.Tech.Prettier, */,
        popoverContent: "Formatting library for <pre>Node</pre>",
      },
      {
        name: "ESLint",
        url: "https://eslint.org/",
        designToken: "simple-icons:eslint" /* Icons.Logos.Tech.Eslint, */,
        popoverContent: "Linting library for <pre>Node</pre>",
      },
      {
        name: "Typescript-ESLint",
        url: "https://typescript-eslint.io/",
        designToken: Icons.Logos.Tech.TypescriptEslint,
        popoverContent: "TypeScript linting library for <pre>Node</pre>",
      },
      {
        name: "StyleLint",
        url: "https://stylelint.io/",
        designToken: "simple-icons:stylelint" /* Icons.Logos.Tech.Stylelint, */,
        popoverContent: "Formatting library for <pre>Node</pre>",
      },
      {
        name: "PostCSS",
        url: "https://postcss.org/",
        designToken: "simple-icons:postcss", // Icons.Logos.Tech.Postcss,
        popoverContent: "CSS processing library for <pre>Node</pre>",
      },
    ],
    url: "https://github.com/fnc314/fnc314.github.io",
    siteUrl: "https://www.fnc314.dev/",
    repo: "fnc314/fnc314.github.io",
    description: `Portfolio page found at <a href="https://www.fnc314.dev/" target="_blank">https://www.fnc314.dev</a> (this site)`,
  },
  {
    name: "blog.fnc314.dev",
    tech: [
      {
        name: "VitePress",
        url: "https://vuejs.github.io/vitepress/v1/",
        designToken: "simple-icons:vitepress", // Icons.Logos.Tech.Vitepress,
        popoverContent: `Static Site Generator based on <a href="https://vite.dev/" target="_blank">Vite</a>`,
      },
      {
        name: "Cloudflare",
        url: "https://cloudflare.com",
        designToken: "simple-icons:cloudflare", // Icons.Logos.Organization.Cloudflare,
        popoverContent: `Uses Cloudflare Pages for hosting blog content`,
      },
    ],
    url: "https://github.com/fnc314/blog-fnc314-dev",
    siteUrl: "https://blog.fnc314.dev",
    repo: "fnc314/blog-fnc314-dev",
    description: `Dedicated <a https="https://vuejs.github.io/vitepress/v1/">VitePress</a> site hosting the content also posted to <a href="https://fnc314.medium.com">Medium &copy;</a>.`,
  },
  {
    name: "fnc314-kmp",
    tech: [
      {
        name: "Mise",
        url: "https://mise.jdx.dev/",
        designToken: Icons.Logos.Tech.Mise,
        popoverContent: "Development Environment Tool Manager",
      },
      {
        name: "Android",
        url: "https://developer.android.com/",
        designToken: "simple-icons:android" /* Icons.Logos.Tech.Android, */,
        popoverContent: "World's most used, open-source operating system",
      },
      {
        name: "Gradle",
        url: "https://docs.gradle.org/",
        designToken: "simple-icons:gradle" /* Icons.Logos.Tech.Gradle */,
        popoverContent: "JVM Build Tool for Java, Kotlin, Android, and more",
      },
      {
        name: "Kotlin",
        url: "https://kotlinlang.org/",
        designToken: "simple-icons:kotlin" /* Icons.Logos.Tech.Kotlin, */,
        popoverContent: "JetBrains' modern JVM languange",
      },
    ],
    url: "https://github.com/fnc314/fnc314-kmp",
    repo: "fnc314/fnc314-kmp",
    description:
      'An exploratory <abbr title="Kotlin Multiplatform">KMP</abbr> architecture demonstrating shared business logic, state management, and build infrastructure across native client targets.',
  },
  {
    name: "mac-os-env-scripts",
    tech: [
      {
        name: "Bash",
        url: "https://www.gnu.org/software/bash/",
        designToken: /* "simple-icons:gnubash", */ Icons.Logos.Tech.Bash,
        popoverContent: "Shell scripting",
      },
      {
        name: "Oh-My-Zsh",
        url: "https://ohmyz.sh/",
        designToken: Icons.Logos.Tech.Zsh,
        popoverContent: "Shell scripting",
      },
    ],
    url: "https://github.com/fnc314/mac-os-env-scripts",
    repo: "fnc314/mac-os-env-scripts",
    description:
      "A suite of interactive <pre>Bash/Zsh</pre> scripts engineered to standardize developer environments, automate repetitive CLI workflows, and instantly restore broken local states.",
  },
  {
    name: "material-theme-viewer",
    tech: [
      {
        name: "HTML",
        url: "https://developer.mozilla.org/",
        designToken: Icons.Logos.Tech.Web.Html,
        popoverContent: "HTML5 for templates",
      },
      {
        name: "CSS",
        url: "https://developer.mozilla.org/",
        designToken: Icons.Logos.Tech.Web.Css,
        popoverContent: "CSS for styles",
      },
      {
        name: "JavaScript",
        url: "https://developer.mozilla.org/",
        designToken: Icons.Logos.Tech.Web.Javascript,
        popoverContent: "JavaScript for simple interactivity",
      },
      {
        name: "Material Theme Builder",
        url: "https://material-foundation.github.io/material-theme-builder/",
        designToken: Icons.Logos.Tech.MaterialDesign,
        popoverContent: "Online tool to generate Material Theme colors from provided images",
      },
    ],
    url: "https://github.com/fnc314/material-theme-viewer",
    repo: "fnc314/material-theme-viewer",
    description:
      'Displays the output of <a href="https://material-foundation.github.io/material-theme-builder/" target="_blank">Material Theme Builder</a> in a simple tabbed interface',
  },
  {
    name: "project_euler",
    tech: [
      {
        name: "Python",
        url: "https://python.org/",
        designToken: "simple-icons:python" /* Icons.Logos.Tech.Python, */,
        popoverContent: "Popular scripting language",
      },
      {
        name: "Ruby",
        url: "https://www.ruby-lang.org/en/",
        designToken: "simple-icons:ruby" /* Icons.Logos.Tech.Ruby, */,
        popoverContent: "Formerly popular scripting language",
      },
    ],
    url: "https://github.com/fnc314/project_euler",
    repo: "fnc314/project_euler",
    description: `Solutions to various <a href="https://projecteuler.net/" target="_blank">Project Euler</a> problems`,
  },
];
