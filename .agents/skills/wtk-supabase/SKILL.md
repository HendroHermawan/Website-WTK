---
name: wtk-supabase
description: "Implement secure Supabase database, authentication, storage, migrations, and RLS for WTK."
---
# WTK Supabase Skill

## Procedure
1. Inspect current Supabase project configuration and official documentation.
2. Propose schema and access matrix before migration.
3. Create versioned SQL migrations; never edit production schema ad hoc.
4. Enable RLS on exposed tables.
5. Define least-privilege policies for anonymous, authenticated, and admin roles.
6. Configure Auth and server-side session handling using the current supported SSR approach.
7. Configure Storage buckets and object policies.
8. Test public read, admin write, unauthorized access, and draft isolation.
9. Document backup, rollback, and environment variables.

## Security
- Service role is server-only.
- Public anon/publishable key is not a secret but must be paired with RLS.
- Do not create an "admin" role based only on user-editable metadata.
- Ask before applying destructive migrations or touching production data.
