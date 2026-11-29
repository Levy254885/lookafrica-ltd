# Security model

- **Authentication:** Firebase Authentication (email/password). Public sign-up must stay disabled (see SETUP.md).
- **Authorization:** roles live in Firestore at `roles/{uid}`. Roles are written only by a `super_admin`.
  No email address is trusted or hardcoded in the rules or the app.
- **Public reads:** only `cms/*` (published website content). Everything else is private.
- **Writes:** `cms/*` is writable by Editors and above; `site`, `navigation`, `footer_links` and `seo` by Admins only.
  Every publish is written to `auditLog`. Role changes are Super Admin only.
- **Contact form:** the only public write (`contactLeads`, create-only with a strict field allow-list). Reading and deleting inquiries requires Admin.
- **Media:** Cloudinary unsigned preset. No API secret is in the browser. Restrict the preset (images only, size cap, fixed folder).
- **Firebase Storage:** unused and fully denied by `storage.rules`.
- Hiding `/admin` is not a security control; the rules are.
