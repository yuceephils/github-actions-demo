# Node CI Matrix demo

Simple Node.js project that shows a Github Actions workflow with a test matrix

## What it does

- Runs simple unit tests on versions 18, 20 and 22 of Node.js
- Caches dependencies
- Triggers on every push and pull request

## Project structure
- `.github/workflows/ci.yml` - CI pipeline
- `src/index.js` - main application code
- `tests/math.test.js` - unit tests

## to run locally
open terminal - "npm test"
without the quotation marks

