

# Admin Panel - Phase 1: Setup and Product Management

## Overview
We'll build the admin panel starting with Supabase setup and a Product Management CRUD interface. This is the first phase of a multi-phase admin panel that will eventually cover leads, content management, and more.

## Step 1: Connect Supabase
- Enable Supabase (Lovable Cloud) on the project to get database, auth, and storage capabilities

## Step 2: Database Schema
Create tables mirroring the existing static data structure:

- **categories** table: id (text, PK), name, description, image, featured (boolean), created_at
- **series** table: id (text, PK), name, description, color, created_at
- **products** table: id (text, PK), name, category_id (FK), series_id (FK), description, image, usps (text array), created_at, updated_at
- **user_roles** table: for admin access control (following the security pattern with `app_role` enum and `has_role` helper function)
- RLS policies: Only admins can insert/update/delete; public can read

## Step 3: Seed Existing Data
Migrate the 6 categories, 4 series, and 16 products from `src/data/products.ts` into the database

## Step 4: Admin Authentication
- Create `/admin/login` page with email/password auth via Supabase Auth
- Protected route wrapper that checks admin role
- Simple layout with sidebar navigation for admin pages

## Step 5: Product Management Page (`/admin/products`)
- **Product list view**: Searchable, filterable table showing all products with category/series badges
- **Add product**: Form with fields for name, category (dropdown), series (dropdown), description, image upload, and USPs
- **Edit product**: Pre-filled form for updating existing products
- **Delete product**: Confirmation dialog before deletion
- Inline management for categories and series (add/edit/delete from the same page or separate sub-tabs)

## Step 6: Update Frontend Data Layer
- Replace static imports from `src/data/products.ts` with Supabase queries using TanStack Query
- Keep the same interfaces/types for backward compatibility
- All existing pages (Products, SeriesDetail, Index) will fetch from the database instead of static data

## Technical Details

### New Files
- `src/pages/admin/Login.tsx` - Admin login page
- `src/pages/admin/Products.tsx` - Product management CRUD
- `src/components/admin/AdminLayout.tsx` - Sidebar layout for admin pages
- `src/components/admin/ProtectedRoute.tsx` - Auth guard component
- `src/components/admin/ProductForm.tsx` - Reusable add/edit form
- `src/integrations/supabase/` - Auto-generated client and types

### New Routes
- `/admin/login` - Login page
- `/admin/products` - Product management

### Dependencies
- Supabase client (auto-added when connecting)
- Existing shadcn components (Table, Dialog, Form, Input, Select, Button) already installed
