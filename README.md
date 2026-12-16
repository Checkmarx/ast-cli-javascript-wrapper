<!-- PROJECT LOGO -->
<br />
<p align="center">
  <a href="">
    <img src="https://raw.githubusercontent.com/Checkmarx/ci-cd-integrations/main/.images/cx_x_icon.png" alt="Logo" width="80" height="80">
  </a>

<h3 align="center">AST-CLI-JAVASCRIPT-WRAPPER</h3>

<!-- TABLE OF CONTENTS -->
<details open="open">
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#about-the-project">About The Project</a>
      <ul>
        <li><a href="#features">Features</a></li>
      </ul>
    </li>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#package-configuration">Package configuration</a></li>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#setting-up">Setting Up</a></li>
      </ul>
    </li>
    <li><a href="#usage">Usage</a></li>
    <li><a href="#development">Development</a></li>
    <li><a href="#cli-version">CLI Version</a></li>
    <li><a href="#contact">Contact</a></li>
  </ol>
</details>

<!-- ABOUT THE PROJECT -->
## About The Project

The JavaScript Wrapper is part of the AST-CLI project and provides a shared, technology-neutral JavaScript/TypeScript
interface to the Checkmarx AST CLI. It bundles the CLI binaries for Windows, macOS and Linux, selects the right one at
runtime, and exposes a typed API on top of it.

The package is published to the GitHub npm registry as `@checkmarx/ast-cli-javascript-wrapper`.

### Features

* Application Security scanning (ASCA)
* Container, IaC, KICS, OSS and SCA realtime scanning
* Secret detection and masking
* Business Logic Flaw (BFL) detection
* Results querying and analysis
* Projects, scans, predicates and remediation suggestions
* Learn More descriptions and samples
* Codebashing and Chat integrations

<!-- GETTING STARTED -->
## Getting Started

### Package configuration

Add the following dependency:

```
"dependencies": {
    "@checkmarx/ast-cli-javascript-wrapper": "{version}"
}
```

The package is hosted on the GitHub npm registry, so your `.npmrc` must point the `@checkmarx` scope at
`https://npm.pkg.github.com`.

### Prerequisites

To be able to build the code you should have:
* Node.js (latest LTS recommended)
* npm 7 or higher

### Setting Up

In your terminal, run:
```
npm install
```

To run integration tests, you need to set up environment variables:

- In Linux/macOS systems run in terminal:
```
export CX_CLIENT_ID="{value}"
export CX_CLIENT_SECRET="{value}"
export CX_APIKEY="{value}"
export CX_BASE_URI="{value}"
export CX_BASE_AUTH_URI="{value}"
export CX_TENANT="{value}"
export PATH_TO_EXECUTABLE="{value}"
```

- In Windows systems run in PowerShell:
```
setx CX_CLIENT_ID {value}
setx CX_CLIENT_SECRET {value}
setx CX_APIKEY {value}
setx CX_BASE_URI {value}
setx CX_BASE_AUTH_URI {value}
setx CX_TENANT {value}
setx PATH_TO_EXECUTABLE {value}
```

Never commit credentials or hardcode base URIs; pass them through `CxConfig` or environment variables.

<!-- USAGE -->
## Usage

```typescript
import { CxWrapper } from "@checkmarx/ast-cli-javascript-wrapper";
import { CxConfig } from "@checkmarx/ast-cli-javascript-wrapper";

const config = new CxConfig();
config.apiKey = "your-api-key";
config.baseUri = "https://ast.checkmarx.net";

const wrapper = new CxWrapper(config, "optional-log-file-path");
```

`CxConfig` accepts `apiKey`, or `clientId` and `clientSecret` as an alternative, plus `baseUri`, `baseAuthUri`,
`tenant` and an optional `pathToExecutable` for a custom CLI binary.

<!-- DEVELOPMENT -->
## Development

```
npm run build          # compile TypeScript to dist/ and copy CLI binaries and test data
npm test               # run the Jest test suite
npm run lint           # run ESLint
npm run lint-and-fix   # run ESLint with auto-fix
```

Before opening a PR, make sure lint, tests and build all pass.

<!-- CLI VERSION -->
## CLI Version

The bundled AST CLI version is pinned in `checkmarx-ast-cli.version`. The CLI binaries in
`src/main/wrapper/resources/` are tracked with Git LFS and must stay in sync with that file. Updates are automated
through the `update-cli` GitHub Actions workflow.

<!-- CONTACT -->
## Contact

Checkmarx - AST Integrations Team

Project Link: [https://github.com/Checkmarx/ast-cli-javascript-wrapper](https://github.com/Checkmarx/ast-cli-javascript-wrapper)


© 2026 Checkmarx Ltd. All Rights Reserved.
