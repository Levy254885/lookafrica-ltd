# LOOK AFRICA GROUP LIMITED: setup

## 1. What you must provide
| Item | Where it goes |
|---|---|
| Firebase web app config (6 values) | `.env.local` and Vercel env vars (`VITE_FIREBASE_*`) |
| Cloudinary cloud name + unsigned upload preset | `VITE_CLOUDINARY_CLOUD_NAME`, `VITE_CLOUDINARY_UPLOAD_PRESET` |
| Production domain | `VITE_SITE_URL` |
| Firebase project id | `.firebaserc` |
| Real contact details, social links, logos | Dashboard > Branding, contact & footer |

## 2. Firebase
1. Create a project; add a Web app; enable **Authentication > Email/Password**; create **Firestore** (production mode).
2. **Disable user sign-up** (Authentication > Settings > User actions) so only users you create can sign in.
3. Deploy rules: `firebase deploy --only firestore:rules,storage`.
4. Add your domain to Authentication > Authorized domains.

## 3. Secure administrator setup (first Super Admin)
1. Console > Authentication > Users > **Add user** (your admin email + a strong password). Copy the user's **UID**.
2. Console > Firestore > create document `roles/<that UID>` with fields `email` (string), `name` (string), `role` = `super_admin`.
3. Sign in at `/admin`. Use **Team & roles** to add Admins/Editors (create their users in the console first).
4. Turn on MFA for admin accounts.

## 4. Cloudinary
Settings > Upload > Upload presets > Add: signing mode **Unsigned**, folder `look-africa`, allowed formats images only, set a max file size. Use its name as `VITE_CLOUDINARY_UPLOAD_PRESET`.
Deleting an image in the dashboard removes it from the website; the file remains in Cloudinary until you delete it there (that needs a secret, so it is intentionally not done in the browser).

## 5. Run / deploy
`npm install` then `npm run dev` / `npm run build`. Deploy on Vercel with the env vars above. `routeTree.gen.ts` is regenerated automatically on the first dev/build run.
