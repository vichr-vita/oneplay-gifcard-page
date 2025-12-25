# Agent Guidelines

## Commands
- **Build**: `npm run build` - Creates production build
- **Dev**: `npm run dev` - Starts development server
- **Lint**: `npm run lint` - Runs ESLint (eslint-config-next with TypeScript)
- **Tests**: No test suite configured yet

## Code Style
- **TypeScript**: Strict mode enabled (`tsconfig.json:7`)
- **Imports**: Use `@/*` path aliases for internal imports (e.g., `import { cn } from "@/lib/utils"`)
- **Types**: Explicit types required, use `type` for non-React types, `interface` for component props
- **Naming**: camelCase for functions/variables, PascalCase for components/types
- **Formatting**: 2-space indentation, double quotes for strings
- **React**: Next.js 16 App Router, React 19, prefer function components with TypeScript
- **Styling**: Tailwind CSS v4 with `cn()` utility from `lib/utils.ts` for className merging
- **Components**: Use `export default function ComponentName()` for pages/layouts
- **Error Handling**: Use TypeScript strict null checks, handle errors explicitly
- **Async**: Use async/await, avoid callbacks
