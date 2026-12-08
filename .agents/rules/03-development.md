---
description: "WTK frontend architecture and code quality constraints"
always_on: true
---
# Development Standards
- Use Next.js App Router and TypeScript strict mode.
- Prefer Server Components; use Client Components only for required browser interactions.
- Use Tailwind CSS consistently and extract repeated patterns into components.
- Separate UI, data access, validation, and domain logic.
- Validate external/user input with Zod or equivalent schema validation.
- Handle loading, empty, error, and success states.
- Keep locale routing consistent for Indonesian and English.
- Avoid unnecessary dependencies; explain new dependencies before adding them.
- Use `next/image` and optimized image formats where appropriate.
- Do not create fake functionality; unfinished features must be labeled or disabled clearly.
