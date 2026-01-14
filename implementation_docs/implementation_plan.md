# Implementation Plan: Careers & HR Website

## 1. Framework & Stack Decision

### Recommendation: **Laravel + Inertia.js (React)**

**Why this is the best choice:**
*   **Hostinger Shared Hosting Compatibility:** Laravel (PHP) runs natively and flawlessly on shared hosting. Unlike Next.js (SSR), which requires a persistent Node.js process (often not allowed or difficult to manage on shared hosting), Laravel serves standard HTTP requests.
*   **matches Your Skills:** You know Laravel and React. Inertia.js acts as the "glue" that allows you to build a classical React Single Page Application (SPA) but keeps the routing and controllers in Laravel. This eliminates the need for a separate API, reducing complexity by half ("Modern Monolith").
*   **SEO & Social Sharing:** While it's an SPA, you can use Inertia's `<Head>` component or standard Blade root variable injection to ensure dynamic Title/Meta tags are present for search engines and social media link previews (OpenGraph). For critical SEO content, standard crawlers (Google) render JS well.
*   **Localization (RTL/LTR):** Laravel includes excellent localization helpers. React is excellent at dynamic UI switching (CSS classes for RTL).
*   **Cost & Maintenance:** Zero extra cost for database/hosting (uses standard MySQL/PHP). Monolith structure means updating one repo updates everything.

**Stack Components:**
*   **Backend:** Laravel 10/11
*   **Frontend:** React (TypeScript recommended) via Inertia.js
*   **Styling:** TailwindCSS (modern, highly customizable, small build size)
*   **Database:** MySQL (Standard on Hostinger)
*   **Icons:** HeroIcons or Lucide React

---

## 2. Project Structure

A Laravel + Inertia structure keeps frontend and backend tightly integrated.

```
/
├── app/
│   ├── Http/
│   │   ├── Controllers/       # Backend Logic (Jobs, Auth, Applications)
│   │   ├── Middleware/        # HandleLocale, HandleInertiaRequests
│   │   └── Requests/          # Validation Logic (StoreJobRequest, ApplyRequest)
│   ├── Models/                # Eloquent Models (Job, User, Application)
│   └── Policies/              # Authorization Rules (Who can edit jobs?)
├── database/
│   ├── migrations/            # Table definitions
│   └── seeders/               # Fake data for testing
├── lang/
│   ├── ar/                    # Arabic translation JSON/PHP files
│   ├── en/                    # English translation JSON/PHP files
├── public/
│   ├── uploads/               # Symlinked storage for CVs/Logos
│   └── build/                 # Compiled CSS/JS assets
├── resources/
│   ├── css/                   # Tailwind entry point
│   ├── js/
│   │   ├── Components/        # Reusable UI (Buttons, Inputs, Cards)
│   │   ├── Layouts/           # Main Layout (Navbar, Footer)
│   │   ├── Pages/             # Page Views (Home, JobDetails, Dashboard)
│   │   │   ├── Auth/          # Login pages
│   │   │   ├── Admin/         # HR Dashboard pages
│   │   │   └── Public/        # Applicant facing pages
│   │   └── app.jsx            # React entry point
│   └── views/
│       └── app.blade.php      # Root HTML template
└── routes/
    ├── web.php                # Main routes
    └── auth.php               # Authentication routes
```

---

## 3. Database Design (ERD)

### Tables

1.  **users** (HR & Admin)
    *   `id` (PK)
    *   `name` (String)
    *   `email` (String, Unique)
    *   `password` (String)
    *   `role` (Enum: 'admin', 'hr')
    *   `created_at`, `updated_at`

2.  **job_categories**
    *   `id` (PK)
    *   `name_en` (String) - Translatable
    *   `name_ar` (String)
    *   `slug` (String, Unique)

3.  **jobs**
    *   `id` (PK)
    *   `user_id` (FK -> users) - Creator
    *   `category_id` (FK -> job_categories)
    *   `title_en` (String)
    *   `title_ar` (String)
    *   `description_en` (Text)
    *   `description_ar` (Text)
    *   `location` (String)
    *   `type` (Enum: 'full-time', 'part-time', 'remote')
    *   `is_active` (Boolean) - For soft hiding
    *   `created_at`, `updated_at`

4.  **applicants** (Can be separate or just metadata on application if no login required)
    *   `id` (PK)
    *   `first_name` (String)
    *   `last_name` (String)
    *   `email` (String)
    *   `phone` (String)

5.  **job_applications**
    *   `id` (PK)
    *   `job_id` (FK -> jobs)
    *   `applicant_id` (FK -> applicants)
    *   `cv_path` (String) - Path to file
    *   `cover_letter` (Text, Nullable)
    *   `status` (Enum: 'pending', 'reviewed', 'shortlisted', 'rejected')
    *   `reviewed_by` (FK -> users, Nullable)
    *   `created_at`, `updated_at`

### Relationships
*   User **hasMany** Jobs
*   Job **belongsTo** Category
*   Job **hasMany** Applications
*   Applicant **hasMany** Applications

### Indexes
*   `jobs`: index on `is_active`, `category_id` (Filtering)
*   `job_applications`: index on `status`, `job_id` (Dashboard statistics)

---

## 4. UI/UX Design

**Aesthetics:** Clean, Professional, Trustworthy. **Fully supports Light & Dark Modes.**
**Palette:**
*   **Primary:** Royal Blue (`#2563EB`) - Professionalism, Trust.
*   **Secondary:** Teal (`#14B8A6`) - Growth, Opportunity.
*   **Neutral (Light):** Slate (`#F8FAFC` bg, `#0F172A` text).
*   **Neutral (Dark):** Navy Slate (`#0F172A` bg, `#F8FAFC` text).
*   **Status Colors:**
    *   Amber (Pending)
    *   Emerald (Accepted/Shortlisted)
    *   Rose (Rejected)

**Dark Mode Implementation:**
*   **Strategy:** Tailwind `darkMode: 'class'` strategy.
*   **Toggle:** specific button in Navbar (Sun/Moon icon).
*   **Persistence:** Save preference in `localStorage` ('theme' = 'dark' | 'light' | 'system') and apply class to `<html>` tag on boot.
*   **Styling:** Use `dark:` prefix for all color overrides (e.g., `bg-white dark:bg-gray-800`).

**Layouts:**
*   **Public (Home/Careers):**
    *   Large Search/Hero banner with gradient overlay.
    *   Grid of Job Cards (Logo, Title, Location, Tags).
    *   "Apply Now" sticky button on mobile.
*   **Job Details:**
    *   Two-column layout (Desktop): Left side details, Right side "Quick Apply" box.
    *   Single column (Mobile): Stacked.
*   **HR Dashboard:**
    *   Sidebar navigation (Jobs, Applications, Settings).
    *   Data Table for applications with quick-action status dropdowns.
    *   Cards for "New Applications", "Open Jobs".

**Accessibility & RTL:**
*   Use CSS Logical Properties (`margin-inline-start` instead of `margin-left`) or Tailwind's `satrt`/`end` utilities (e.g., `ps-4` instead of `pl-4`) to support RTL automatically.
*   High contrast text.

---

## 5. Authentication & Permissions

**Implementation:**
Use **Laravel Breeze** (React version). It provides plain auth scaffolding.

**Roles:**
1.  **Admin:** Can create Users, Manage Categories, Delete any data.
    *   Middleware: `role:admin`
2.  **HR Manager:** Can Create/Edit Jobs, View/Manage Applications.
    *   Middleware: `auth` (Basic access) + Policies (`viewAny`, `update`).

**Security:**
*   Admins protected by standard Laravel Auth Guard.
*   Route Group for `/admin` or `/dashboard` requiring authentication.

---

## 6. Job Application Flow

1.  **Guest** views Job Details.
2.  Clicks "Apply".
3.  **Form Modal/Page** appears:
    *   Name, Email, Phone.
    *   CV Upload (Input type="file", accept=".pdf,.doc").
    *   Client-side validation (File size < 5MB).
4.  **Submission:**
    *   POST request to backend.
    *   Backend validates file mime type (`mimes:pdf,docx`).
    *   File stored in `storage/app/public/cvs`.
    *   Database entry created.
5.  **Confirmation:**
    *   UI shows success message.
    *   **Queue/Job:** Send "Application Received" email to applicant.
    *   **Queue/Job:** Send "New Applicant" alert to HR.
6.  **HR Review:**
    *   HR sees notification.
    *   Opens application, previews PDF.
    *   Changes status "Pending" -> "Reviewed".

---

## 7. Multilingual Strategy (AR / EN)

**Approach:**
*   **URL Structure (CRITICAL FOR SEO):** Use URL prefixes. Google recommends distinct URLs for each language.
    *   `website.com/en/jobs/backend-dev`
    *   `website.com/ar/jobs/backend-dev`
    *   **Implementation:** Wrap routes in a `Route::group(['prefix' => '{locale}'])` block.
    *   **Middleware:** Create `SetLocale` middleware that reads the `{locale}` segment and sets `App::setLocale($locale)`.
*   **Content Translation:**
    *   **Static Text:** `lang/en/ui.php` ("Submit", "Login") accessed via `__('ui.submit')` in Laravel, passed to React as props or using a shared JSON.
    *   **Dynamic Data:** Database columns `title_en`, `title_ar`.
    *   **Frontend helper:** `const { locale } = usePage().props; const title = job['title_' + locale];`
*   **RTL:**
    *   In `app.blade.php`: `<html dir="{{ app()->getLocale() == 'ar' ? 'rtl' : 'ltr' }}">`
    *   Tailwind Config: Ensure `rtl` variant isn't needed if using logical spacing (`ms-4`, `pe-4`).

---

## 8. Deployment on Hostinger

1.  **Local Build:**
    *   Run `npm run build` locally. This generates the `public/build` assets (JS/CSS).
    *   Compress the project folder (excluding `node_modules`).
2.  **Upload:**
    *   Upload zip to `public_html/` (or a subfolder alongside it for security, point `public_html` index to it).
    *   For simplicity on Shared: Put contents in root. `public` folder contents go to `public_html`.
3.  **Database:**
    *   Create MySQL DB in Hostinger Panel.
    *   Import local SQL dump or run migrations if SSH is available (Hostinger usually allows SSH). `php artisan migrate`.
4.  **Environment:**
    *   Copy `.env.example` to `.env`.
    *   Update `DB_...` credentials.
    *   Set `APP_ENV=production`, `APP_DEBUG=false`.
    *   Set `APP_URL=https://your-domain.com`.
5.  **Storage:**
    *   Run `php artisan storage:link` (via SSH) to expose the uploads folder.
6.  **Permissions:**
    *   Ensure `storage` and `bootstrap/cache` are writable (`chmod 775`).

---

## 9. Security Best Practices

*   **File Uploads:**
    *   **Never** trust user input. Rename files upon upload (UUID.pdf).
    *   Validate extensions **and** mime types.
    *   Store outside web root if possible, or serve via a dedicated route that checks auth (if CVs are private).
    *   *Note:* For HR site, CVs should usually only be accessible by HR. Store in `storage/app/cvs` (private) and create a controller `DownloadCvController` that checks `auth()->check()` before streaming the file.
*   **SQL/XSS:**
    *   Laravel Eloquent protects against SQLi automatically.
    *   React escapes output automatically (XSS protection).
*   **CSRF:**
    *   Laravel has easy CSRF protection built-in (cookies).

---

## 10. Future Scalability

*   **Queues:** Move email sending to a background queue (Database Driver works on shared hosting, just needs a cron job `artisan queue:work --stop-when-empty`).
*   **Storage:** If disk fills up, switch filesystem driver to S3 (AWS/DigitalOcean Spaces) for CV storage.
*   **Analytics:** Add `logging` table for view counts on jobs.

---

## 11. Task Breakdown

**Phase 1: Setup & Auth (Days 1-2)**
*   Initialize Laravel + Inertia + Tailwind.
*   Set up Database & Migrations (Users, Roles).
*   Implement Authentication (Login/Logout).
*   Create Admin/Dashboard Layout.

**Phase 2: Core HR Features (Days 3-5)**
*   CRUD Jobs (Create, Edit, Delete, soft delete).
*   Rich Text Editor for Job Description.
*   Job Categories Management.

**Phase 3: Public Interface (Days 6-8)**
*   Home Page (Search, featured jobs).
*   Job Listing Page (Filters).
*   Job Details Page.
*   Localization Application (AR/EN toggle).

**Phase 4: Applications & Files (Days 9-10)**
*   Apply Form (File Upload).
*   Logic to store secure CVs.
*   HR Dashboard "Applications" view.
*   Email Notifications.

**Phase 5: Refinement & Deploy (Day 11-12)**
*   Design polish (Mobile responsiveness).
*   SEO Metatags.
*   Hostinger Deployment.

