# DharmaJnana Opinion — setup and deployment

This folder contains the first implementation of the Opinion section. It is not live until the database migration is applied and the site is deployed.

## 1. Review and apply the database migration

1. Open the Supabase project already used by the scripture library.
2. Open **SQL Editor** and create a new query.
3. Copy the complete contents of `supabase/migrations/20261230_opinion_section.sql` from this branch.
4. Review it, then run it.
5. Confirm that the tables `opinion_admins`, `opinion_articles`, `opinion_profiles`, `opinion_comments`, and `opinion_likes` exist, and that the `opinion-covers` storage bucket exists.

Do not paste a service-role key into either HTML file. The browser uses only the existing Supabase publishable key.

## 2. Create the administrator account

1. In Supabase **Authentication → Users**, create/invite the administrator account using the email address you control.
2. Copy that account's UUID.
3. In SQL Editor, run the following after replacing the placeholder with that UUID:

```sql
insert into public.opinion_admins (user_id)
values ('REPLACE-WITH-AUTH-USER-UUID');
```

Only a user explicitly inserted into `opinion_admins` can enter the dashboard. Public sign-up is not implemented.

Admin page: `/opinion/admin/`

## 3. Hosting and routing

The repository currently has no checked-in hosting configuration that establishes the production domain or deployment provider. Deploy the branch using the same static hosting provider and project settings as the existing scripture library. Preserve the existing site root and Supabase configuration.

The public page is in `opinion/index.html`; the admin page is in `opinion/admin/index.html`. These are static HTML entry points and should be served at `/opinion/` and `/opinion/admin/` respectively. If the hosting provider does not automatically serve directory index files, add equivalent rewrites in that provider's configuration (do not alter the existing homepage file).

## 4. Important implementation status

This is an initial scaffold, not a completed production release. The public listing and article view read from `opinion_articles`; the admin page supports authentication, article create/edit/delete, and basic content formatting. The following work remains before public launch:

- Integrate the Opinion link into the existing site navigation. This requires an explicit edit to the protected root `index.html`; it has intentionally not been changed.
- Test the migration and RLS policies in the actual Supabase project.
- Complete robust rich-text sanitisation and safe image upload workflow.
- Implement Hindi/English article selection and fallback.
- Implement likes, threaded comments, user profile display, comment moderation, and analytics.
- Validate all public/admin routes on the actual hosting provider.
- Review accessibility, mobile layouts, and production security.

Do not publish this feature as production-ready until these steps have been completed and tested.
