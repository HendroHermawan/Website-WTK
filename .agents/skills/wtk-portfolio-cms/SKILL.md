---
name: wtk-portfolio-cms
description: "Design and implement the WTK portfolio model, case-study pages, and admin content workflows."
---
# WTK Portfolio CMS Skill

## Content model
A portfolio project should support:
- id
- slug
- locale-aware title and summary
- client name (optional/verified)
- category
- year (optional)
- role and services
- cover image and ordered gallery
- challenge, approach, solution, outcome
- SEO title and description
- draft/published status
- created/updated timestamps

## Procedure
1. Confirm content fields and editorial workflow.
2. Design public listing, category filtering, and case-study layout.
3. Design admin create/edit/preview/publish flow.
4. Validate slugs, required fields, image references, and locale completeness.
5. Enforce server-side authorization for mutations.
6. Add empty, loading, error, and success states.
7. Test draft visibility, publishing, filtering, and locale behavior.

Never expose draft content publicly. Never invent project information.
