---
name: wtk-qa-deployment
description: "Audit, test, optimize, and prepare the WTK Next.js website for self-hosted production."
---
# WTK QA and Deployment Skill

## QA sequence
1. Typecheck and lint.
2. Unit/integration tests available.
3. Production build.
4. Browser test all public and admin routes.
5. Check mobile, tablet, desktop.
6. Check keyboard navigation, contrast, labels, focus, reduced motion.
7. Check metadata, canonical, sitemap, robots, Open Graph.
8. Check image optimization, caching, and loading behavior.
9. Check auth boundaries, RLS, upload validation, and secret exposure.
10. Record defects and severity.

## Self-host deployment
- Prefer supported Node.js server or Docker deployment.
- Place Nginx or equivalent reverse proxy in front of the app.
- Configure HTTPS, firewall, environment secrets, logs, health checks, backups, and restart policy.
- Use a staging environment before production.
- Ask before DNS changes, production deploy, or database migration.
- Never report production-ready while critical security or functional defects remain.
