# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a Jest testing examples repository demonstrating various JavaScript and TypeScript operations, including REST API interactions, class patterns, mocking, and type operations. The project uses modern ES modules with Babel transpilation for Jest compatibility.

## Development Commands

### Installation

- Node.js 22 is recommended (matches CI)
- Yarn 4 is used via Corepack (packageManager: yarn@4.9.1)

```bash
# One-time setup on your machine
corepack enable

# Install dependencies
yarn
```

### Testing

```bash
# Run all tests with coverage (TZ=Australia/Sydney)
yarn test

# Run a specific test file
yarn test src/camelCase.test.js

# Run only the mocked REST tests (no network)
yarn test src/restOperationsMock.test.js

# Run integration REST tests (perform real HTTP calls)
yarn test src/restOperations.test.js

# Run tests matching a pattern
yarn test --testNamePattern="REST Operations"

# Run tests in watch mode
yarn test --watch

# Run tests with verbose output
yarn test --verbose
```

### Code Quality

```bash
# Check linting
yarn lint

# Fix linting issues
yarn lintFix

# Check formatting
yarn pretty

# Fix formatting issues
yarn prettyFix

# Run all checks (lint, prettier, tests)
yarn all

# Fix all auto-fixable issues (lint and prettier)
yarn fix
```

## Environment Variables

Required for OpenAI API tests:

```bash
export OPENAI_API_KEY=<your_openai_api_key>
```

## Architecture & Key Patterns

### Module System

- Uses ES modules (`"type": "module"` in package.json)
- Babel transpiles TypeScript and modern JS for Jest compatibility
- Jest configured with `babel-jest` transformer

### Testing Patterns

1. **Mocking External Dependencies**

   - `restOperationsMock.test.js` - Shows axios mocking with `jest.mock('axios')`
   - `classOperations.test.js` - Demonstrates module mocking for async REST calls
   - Mock calls must be at file top level, not in `beforeEach` blocks

2. **Async Testing**

   - `openAi.test.js` - Tests OpenAI API integration
   - `restOperations.test.js` - Tests real HTTP calls
   - `typeOperations.test.ts` - Shows Promise-based async testing with TypeScript

3. **Class Testing with Two-Phase Construction**
   - `classOperations.js` - Implements Person class with async `initialize()` method
   - Separates synchronous constructor from async operations
   - Tests both initialization and method behavior

### Configuration Details

**Jest Configuration (`jest.config.js`)**:

- Coverage threshold: 80% for branches, functions, lines
- Transforms both `.js` and `.ts` files via Babel
- Configured for Node environment
- ES module support with `extensionsToTreatAsEsm: [".ts"]`

**TypeScript Configuration**:

- Target: ES2020
- Module: ESNext
- Strict mode enabled
- Source maps enabled for debugging

**Babel Configuration**:

- `@babel/preset-env` targeting current Node version
- `@babel/preset-typescript` with namespace support

**ESLint Configuration**:

- Uses flat config via `eslint.config.js` for JS/TS (with `globals` and `@typescript-eslint`)
- A legacy `.eslintrc.json` is present, but lint scripts use the flat config

## CI/CD

GitHub Actions workflow (`build.yml`):

- Runs on push (excluding README changes)
- Uses Node.js 22 with Yarn 4 (via Corepack)
- Executes lint, prettier, and test checks
- Requires `OPENAI_API_KEY` secret for API tests
