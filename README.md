# Reactify

<div align="center">
    <img
        alt="Reactify logo"
        aria-label="Reactify logo"
        height="96px"
        src="./public/icons/favicon.svg"
        title="Reactify logo"
        width="96px"
    />
    <h3 align="center">A simple starter kit for React</h3>
</div>

## Tech Stack

<div align="center">
    <img alt="Font Awesome" src="https://img.shields.io/badge/Font%20Awesome-538DD7.svg?style=for-the-badge&logo=Font-Awesome&logoColor=white" title="Font Awesome">
    <img alt="GitHub Actions" src="https://img.shields.io/badge/GitHub%20Actions-2088FF.svg?style=for-the-badge&logo=GitHub-Actions&logoColor=white" title="GitHub Actions" />
    <img alt="HeroUI" src="https://img.shields.io/badge/HeroUI-000000.svg?style=for-the-badge&logo=HeroUI&logoColor=white" title="HeroUI">
    <img alt="Node.js" src="https://img.shields.io/badge/Node.js-5FA04E.svg?style=for-the-badge&logo=nodedotjs&logoColor=white" title="Node.js" />
    <img alt="pnpm" src="https://img.shields.io/badge/pnpm-F69220.svg?style=for-the-badge&logo=pnpm&logoColor=white" title="pnpm" />
    <img alt="React" src="https://img.shields.io/badge/React-61DAFB.svg?style=for-the-badge&logo=React&logoColor=black" title="React" />
    <img alt="Sematic Versioning" src="https://img.shields.io/badge/SemVer-3F4551.svg?style=for-the-badge&logo=SemVer&logoColor=white" title="Semantic Versioning">
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4.svg?style=for-the-badge&logo=Tailwind-CSS&logoColor=white" title="Tailwind CSS">
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6.svg?style=for-the-badge&logo=TypeScript&logoColor=white" title="TypeScript" />
    <img alt="Vite" src="https://img.shields.io/badge/Vite-9135FF.svg?style=for-the-badge&logo=Vite&logoColor=white" title="Vite" />
    <img alt="Vitest" src="https://img.shields.io/badge/Vitest-6E9F18.svg?style=for-the-badge&logo=Vitest&logoColor=white" title="Vitest" />
</div>

## Overview

This is a simple starter kit for React.

## Features

1. Beautiful UI via `HeroUI`, `Tailwind CSS`, `Font Awesome` and `Fontsource`
2. Mobile-first design
3. Security by default via `Content Security Policy`
4. SEO-friendly via `react-helmet-async`

## Screenshots

<div align="center">
    <figure>
        <img alt="A screenshot of the homepage" src="./public/images/reactify-homepage.png" title="A screenshot of the homepage">
        <figcaption>A screenshot of the homepage</figcaption>
    </figure>
</div>

## Prerequisites

Before setting up the website, make sure you have:

1. `Node.js`: a runtime environment for running the website
2. `pnpm`: a package manager for installing dependencies

## Installation

Follow these steps to set up the website:

1. Clone the repository:

```bash
git clone https://github.com/madliani/reactify.git
cd reactify
```

2. Install dependencies:

```bash
pnpm install
```

3. Run tests:

```bash
pnpm test
```

5. Build the website:

```bash
pnpm build
```

## Project Structure

- `.github/`: a directory containing files for `GitHub`
    - `.github/workflows/`: a directory containing workflow files for
      `GitHub Actions`
        - `.github/workflows/check-stable.yaml`: a workflow file for checking
          the `stable` branch
        - `.github/workflows/check-unstable.yaml`: a workflow file for checking
          the `unstable` branch
- `.husky/`: a directory containing the `Husky` hooks
- `app/`: a directory containing the `React` app
    - `blocks/`: a directory containing blocks of the app
    - `components/`: a directory containing components of the app
    - `configurations/`: a directory containing configurations files of the app
    - `handlers/`: a directory containing handlers for routes of the router
    - `layouts/`: a directory containing layouts of the app
    - `router/`: a directory containing the router of the app
        - `router/Router.tsx`: the router of the app
    - `templates/`: a directory containing templates of the app
    - `app/App.tsx`: the app
- `public/`: a directory containing assets for the website
    - `assets/icons/`: a directory containing icons for the website
    - `assets/images`: a directory containing icons for the website
- `src/`: a directory containing the `TypeScript` program and `CSS` styles for
  the `index.html` file
    - `src/styles/`: a directory containing styles for the `index.html` file
        - `src/styles/global.tw.css`: a `Tailwind CSS` file, which contains
          global styles for the `index.html`
        - `src/styles/index.tw.css`: a `Tailwind CSS` file, which contains
          styles for the `index.html`
        - `src/styles/tailwindcss.config.css`: a `CSS`-based `Tailwind CSS`
          configuration file
        - `src/styles/vendor.tw.css`: a `Tailwind CSS` file, which contains
          style imports for the `index.tw.css` file
    - `src/logger`: a directory containing logger for the entry point
        - `src/logger/logger.ts`: the logger for the entry point
    - `src/utilities`: a directory containing utilities for the entry point
    - `src/index.tsx`: a directory containing entry point of the program
- `tests/`: a directory containing tests for the app
    - `tests/unit/`: a directory containing unit tests for the app
        - `tests/unit/setup.ts`: a setup file for the tests
- `.browserslistrc`: a `Browserslist` configuration file
- `.gitattributes`: a `Git` attributes file
- `.gitignore`: a `Git` ignore file
- `.node-version`: a file, which contains `Node.js` version
- `.stylelintignore`: a `Stylelint` ignore file
- `AUTHORS.txt`: an `AUTHORS` file
- `CHANGELOG.md`: a `CHANGELOG.md` file
- `CONTRIBUTING.md`: a `CONTRIBUTING.md` file
- `cspell.config.ts`: a `TypeScript`-based `cSpell` configuration file
- `eslint.config.ts`: a `TypeScript`-based `ESLint` configuration file
- `index.html`: an `index.html` file
- `LICENSE.txt`: a license file
- `lint-staged.config.ts`: a `TypeScript`-based `lint-staged` configuration file
- `Makefile`: a `Makefile`
- `oxfmt.config.ts`: a `TypeScript`-based `Oxfmt` configuration file
- `oxlint.config.ts`: a `TypeScript`-based `Oxlint` configuration file
- `package.json`: a `package.json` file
- `pnpm-lock.yaml`: a `pnpm` lockfile
- `pnpm-workspace.yaml`: a `pnpm-workspace.yaml` file
- `README.md`: a `README` file
- `stylelint.config.ts`: a `TypeScript`-based `Stylelint` configuration file
- `tsconfig.base.json`: a base `TypeScript` configuration file
- `tsconfig.json`: a main `TypeScript` configuration file
- `vercel.json`: a `JSON`-based configuration file for `Vercel`
- `vite.config.ts`: a `TypeScript`-based `Vite` configuration file
- `vitest.config.ts`: a `TypeScript`-based `Vitest` configuration file

## Branches

- `stable`: a stable branch for production builds
- `unstable`: an unstable branch for development and testing

> **Note:** If you were expecting to see additional branches here, please see
> [Git Workflow](./README.md#git-workflow).

## Git Workflow

This is my personal project that I'm developing alone and for my own purposes.
For that reason, a **simplified** `Git` workflow is used here.

The **simplified** `Git` workflow contains the following steps:

0. Pull from the remote (optional)
1. Synchronize the `unstable` branch with the `stable` branch
2. Make a new branch for a new feature, bugfix, or hotfix from the `unstable`
   branch
3. Push branch to the remote
4. Implement the feature, bugfix, or hotfix within the branch
5. Test the feature, bugfix, or hotfix within the branch
6. Synchronize the `unstable` branch with the `stable` branch (optional)
7. Synchronize the branch with the `unstable` branch (optional)
8. Retest the feature, bugfix, or hotfix within the branch (optional)
9. Merge the branch into the `unstable` branch
10. Merge the `unstable` branch into the `stable` branch
11. Make a release within the `stable` branch
12. Delete the branch
13. Push changes to the remote

> **Note:** The optional steps are needed if you are developing a few features,
> bugfixes, or hotfixes at the same time.

## Notes for developers

1. The `Husky` hooks aren't configured to work with the `Yarn` package manager.
2. The project is a `React`-based single-page application (SPA).
3. The size of the image for `The Open Graph protocol` should be `1200x630`
   pixels.

## Contributing

To learn about contributing to the project, see
[CONTRIBUTING.md](./CONTRIBUTING.md).

## License

The project is distributed under the [Unlicense](./LICENSE.txt) license, with
the exception of [certain assets](./README.md#attributions).

## Attributions

The project uses the following assets:

1. [Reactify logo](./public/icons/favicon.svg):
    ```json
    {
        "name": "React logo",
        "url": "https://icon-icons.com/icon/react-original-logo/146374",
        "license": "Free for commerical use",
        "author": {
            "name": "Julien Monty",
            "url": "https://icon-icons.com/authors/934-julien-monty/"
        },
        "from": { "name": "Icon-Icons.com", "url": "https://icon-icons.com/" }
    }
    ```

## FAQs

### 1. Why are some development dependencies necessary?

These dependencies are necessary for other dependencies to work correctly.

| Dependency | Purpose                         |
| ---------- | ------------------------------- |
| tslib      | Dependency for the `TypeScript` |
