-- ============================================================================
-- PT Warna Timur Kreasindo (WTK) — Optional Initial Seed (DEMO Data)
-- Run AFTER 001_wtk_cms.sql if you want to pre-populate initial settings & services
-- ============================================================================

insert into public.site_settings (id)
values (1)
on conflict (id) do nothing;

insert into public.services (index_code, sort_order, title, summary, deliverables, status)
values
  ('01', 1, 'Brand Identity', 'Cohesive identity systems that define how organizations look, speak, and endure across every touchpoint.', array['Brand Strategy & Positioning', 'Logo & Visual Systems', 'Typography & Color Architecture', 'Comprehensive Brand Guidelines'], 'published'),
  ('02', 2, 'Graphic Design', 'Editorial print, corporate publications, packaging, and visual communication executed with Swiss-inspired clarity.', array['Annual Reports & Monographs', 'Packaging & Print Collateral', 'Presentation & Corporate Decks', 'Environmental & Exhibition Graphics'], 'published'),
  ('03', 3, 'Photography', 'Art-directed commercial, architectural, editorial, and product photography tailored to each brand''s visual language.', array['Campaign & Editorial Shoots', 'Product & Still-Life Photography', 'Corporate & Architectural Documentation', 'Post-Production & Color Grading'], 'published'),
  ('04', 4, 'Videography', 'Purposeful brand films, corporate profiles, and visual narratives crafted from concept through final cut.', array['Brand & Campaign Films', 'Corporate Profile Videos', 'Motion Direction & Editing', 'Social & Digital Cutdowns'], 'published'),
  ('05', 5, 'Illustration', 'Bespoke illustration systems and editorial artwork that bring distinctive character and clarity to brand storytelling.', array['Custom Brand Illustration Systems', 'Editorial & Campaign Artwork', 'Iconography & Visual Metaphors', 'Packaging & Print Illustrations'], 'published'),
  ('06', 6, 'Digital Marketing', 'Strategic creative campaigns and digital communication designed to connect brands with the right audience.', array['Creative Campaign Direction', 'Social Media Visual Systems', 'Digital Launch Collateral', 'Content Strategy & Performance Assets'], 'published')
on conflict do nothing;

-- ============================================================================
-- REGISTER YOUR FIRST ADMIN USER:
-- 1. Create a user in Supabase Dashboard -> Authentication -> Users
-- 2. Copy their UUID and run:
--
-- insert into public.admin_users (user_id, email, role)
-- values ('PASTE-AUTH-USER-UUID-HERE', 'admin@your-domain.com', 'super_admin');
-- ============================================================================
