---
description: "Security, privacy, CMS, and deployment safety requirements"
always_on: true
---
# Security Rules
- Never commit `.env`, `.env.local`, API keys, passwords, tokens, private keys, or production secrets.
- Keep Supabase service-role credentials server-only.
- Enable and test Row Level Security for tables exposed to clients.
- Protect admin pages and mutations with server-side authentication and authorization.
- Validate upload type, size, extension, and ownership.
- Use least-privilege database policies.
- Do not expose internal admin metadata or private records through public queries.
- Ask before destructive migrations, deleting records/files, changing production credentials, DNS, firewall, or deployment.
- Do not run production migrations without backup/rollback planning and explicit approval.
