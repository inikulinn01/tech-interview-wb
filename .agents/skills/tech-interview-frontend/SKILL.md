---
name: tech-interview-frontend
description: Develop and review the Tech Interview WB frontend. Use for routes, UI, reusable UI kit components, server data, and FSD boundaries in this project.
---

# Tech Interview WB

- Keep routing, application providers, and global Tailwind styles in `src/app`. Put screen-specific UI in the corresponding `src/pages` slice.
- Give each FSD slice and independently imported shared module a public entry point (`index.ts`). Import across layers downward via the public entry point and the `@/` alias. Keep entry points at the slice or shared module boundary. Use relative imports for nested implementation modules within that boundary.
- Add brief JSDoc to interfaces, type aliases, their fields, functions, methods, and named static constants. Document each named function or method parameter with `@param` and describe its purpose in a few words.
- Write code comments and JSDoc in Russian.
- Put interfaces and type aliases in a dedicated `types.ts` at the module boundary. Keep functions, runtime classes, and values in implementation files. Re-export public types with `export type` from the existing entry point.
- Name fixed values `SCREAMING_SNAKE_CASE`. Group static configuration, regular expressions, and lists of supported values in a nearby `constants.ts`. Use camelCase for variables computed at runtime.
- Keep single-screen business logic in the page and add domain layers as responsibilities emerge.
- Define each React component in its own file. Keep each component file at 300 lines or fewer. Split larger components into focused components in separate files.
- Use Ant Design (`antd`) as the UI kit and Tailwind CSS for page layout. Always use Ant Design components through wrapper components in `src/shared/ui`, including the first use. Check for an existing wrapper before adding one.
- Keep imports of Ant Design components and their types inside the wrappers. Export project-owned components and prop types through each wrapper’s `index.ts`. Define only the props consumers need so the UI library can be replaced inside the wrapper. Keep business behavior in the consuming slice and give shared components accessible defaults.
- Use the app-wide TanStack Query provider for server state. Configure shared query defaults in the application's `QueryClient`. Override a default in an individual query only when it needs different behavior.
- Keep two files in `src/entities/<entity>/api` for entities with queries. Define request methods without query hooks in `requests.ts`. Define query keys, options, and hooks that call those methods in `queries.ts`. Expose what consumers need through the entity's public API. Reserve `src/shared/api` for domain-independent infrastructure such as the HTTP client.
- Run `npm run build` after changes. For routing changes, also verify navigation and direct URL entry.
