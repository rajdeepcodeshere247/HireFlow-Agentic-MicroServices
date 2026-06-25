# Packages

`packages` contains workspace-shared libraries.

## Current packages

- `types`: shared TypeScript types
- `ui`: shared UI exports
- `utils`: shared utility exports

## How to use this folder

- Put cross-app helpers here when they are genuinely reused
- Keep runtime-specific service code inside `apps` or `services`
- Promote stable contracts into `types` when frontend and backend need the same shape
