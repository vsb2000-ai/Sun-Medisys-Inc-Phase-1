

# Admin Inquiries Management System

## Overview
Build a full-featured inquiry management section in the admin panel. This includes a database table for storing form submissions, an admin page with filters/search/table, a detailed inquiry view panel, CSV export, anti-spam measures, and dashboard alerts for new leads.

---

## Phase 1: Database Setup

Create an `inquiries` table to store all form submissions with the extended fields:

| Column | Type | Notes |
|---|---|---|
| id | uuid (PK) | Auto-generated |
| full_name | text | Required |
| email | text | Optional |
| country | text | Required |
| phone | text | Required |
| product_of_interest | text | Optional |
| additional_details | text | Optional |
| source_page | text | Which page the form was submitted from |
| ip_address | text | Captured via edge function |
| status | text | Default "New" (New, Contacted, Qualified, Converted, Spam) |
| priority | text | Default "Medium" (Low, Medium, High, Urgent) |
| lead_score | integer | Default 0, auto-calculated |
| assigned_to | text | Free-text assignee name |
| internal_notes | text | Admin notes |
| tags | text[] | Array of tags (Distributor, Export, Bulk Order, etc.) |
| is_spam | boolean | Default false |
| created_at | timestamptz | Submission time |
| updated_at | timestamptz | Last modification |

RLS policies: Read/update/delete for authenticated admin users only. Public insert allowed (for form submissions).

---

## Phase 2: Edge Function for Secure Submission

Create a `submit-inquiry` edge function that handles:
- Receiving form data from the frontend
- Capturing IP address from request headers
- Detecting the source page (passed from frontend)
- Email format validation (server-side)
- Rate limiting (max 3 submissions per IP per hour, tracked via a simple query)
- Spam keyword detection (checks for common spam patterns in message body)
- Auto-calculating a basic lead score based on fields filled
- Auto-marking suspicious submissions as "Spam"
- Inserting the validated record into the `inquiries` table

---

## Phase 3: Update Inquiry Form (Frontend)

Modify `src/components/InquiryForm.tsx` to:
- Submit via the edge function instead of the fake timeout
- Pass `source_page` (current URL path) along with form data
- Keep existing Zod validation as client-side layer

---

## Phase 4: Admin Inquiries Page

Create `src/pages/admin/Inquiries.tsx` with:

### Table View
- Columns: Date/Time, Name, Country, Product, Status (colored badge), Assigned To, Priority (colored badge)
- Sortable by date (default: newest first)
- Pagination (20 per page)

### Filters and Search
- Text search across name, email, phone, product
- Status filter dropdown (All, New, Contacted, Qualified, Converted, Spam)
- Priority filter dropdown (All, Low, Medium, High, Urgent)
- Date range filter (optional, simple "Last 7 days", "Last 30 days", "All time")

### Actions
- "Export CSV" button -- downloads all filtered results as a CSV file
- "View" button on each row opens the detailed view

### Dashboard Alert Badge
- Show unread/new inquiry count badge on the sidebar "Inquiries" nav item in AdminLayout

---

## Phase 5: Detailed Inquiry View

A sheet/dialog that opens when clicking "View" on an inquiry row. Two-column layout:

### Left Side (Read-only submission data)
- Full form submission (Name, Email, Phone, Country, Product, Message)
- Product of interest (as a clickable link to /products if applicable)
- Source page (the URL where form was submitted)
- Country with a flag emoji (mapped from country name)
- Submission date and time
- IP address

### Right Side (Admin actions)
- Status dropdown (New, Contacted, Qualified, Converted, Spam)
- Priority dropdown (Low, Medium, High, Urgent)
- Lead score display
- Assigned To text input
- Internal notes textarea (with save button)
- Tags section with preset tag buttons (Distributor, Export, Bulk Order, OEM, Hospital, Clinic) -- click to toggle
- WhatsApp quick reply button (opens wa.me link with the inquiry's phone number)
- All changes auto-save or save via a single "Update" button

---

## Phase 6: Anti-Spam Measures (No reCAPTCHA)

Implemented inside the edge function:
- Email format validation (regex server-side)
- IP logging (stored in inquiries table)
- Rate limiting (query count of submissions from same IP in last hour)
- Spam keyword detection (list of common spam words in message/name fields)
- Auto-flag suspicious submissions with `is_spam = true` and `status = "Spam"`

---

## Phase 7: CSV Export

Client-side CSV generation from the filtered inquiries data:
- Includes all columns: Date, Name, Email, Phone, Country, Product, Status, Priority, Assigned To, Lead Score, Tags, Source Page, Notes
- Downloads as `inquiries-export-YYYY-MM-DD.csv`

---

## Phase 8: Route Registration

Add `/admin/inquiries` route to `App.tsx` wrapped in `ProtectedRoute`.

---

## Files to Create
- `supabase/functions/submit-inquiry/index.ts` -- Edge function for secure form submission
- `src/pages/admin/Inquiries.tsx` -- Main inquiries management page with table, filters, detail view

## Files to Modify
- `src/components/InquiryForm.tsx` -- Point submission to edge function, pass source page
- `src/App.tsx` -- Add /admin/inquiries route
- `src/components/admin/AdminLayout.tsx` -- Add new inquiry count badge on sidebar
- `src/pages/admin/Dashboard.tsx` -- Add inquiry count to stats

---

## What is NOT included in this pass
- **reCAPTCHA** -- Skipped per your preference, can be added later
- **Email/WhatsApp notifications** -- Skipped, dashboard alerts only for now
- **CRM export** -- Requires a specific CRM platform; the CSV export covers data portability for now

