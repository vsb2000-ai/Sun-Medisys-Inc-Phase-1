

## Plan: Connect Frontend to Supabase + Set Up File Storage

### Part 1: Verify Database on the Website

Currently, the website reads product data from a **static file** (`src/data/products.ts`). All frontend components -- `CategoryBrowser`, `SeriesExplorer`, `SeriesDetail`, `ProductCard`, and `FeaturedProducts` -- import directly from this file. To see your Supabase data reflected on the website, we need to switch these components to fetch from the database.

**What we'll do:**

1. **Create a data-fetching hook** (`src/hooks/useProducts.ts`) using React Query that fetches categories, series, and products from Supabase
2. **Update `CategoryBrowser`** to fetch categories and products from Supabase instead of the static import
3. **Update `SeriesExplorer`** to fetch series data from Supabase
4. **Update `SeriesDetail`** page to fetch from Supabase
5. **Update `ProductCard`** to handle the new data shape (column names use `category_id`/`series_id` instead of `categoryId`/`seriesId`)
6. **Keep `src/data/products.ts` as a fallback** until we confirm everything works

**Quick verification step (before any code changes):** You can check your data is in Supabase right now by navigating to `/admin/products` after logging in -- that page already fetches from Supabase.

---

### Part 2: Set Up Supabase Storage for Product Assets

For uploading product images, videos, manuals, and brochures, we'll use **Supabase Storage** buckets.

**Storage structure:**

```text
product-assets/          (public bucket - for images & videos)
  images/
    {product-id}/
      main.webp          (primary product image)
      gallery-1.webp     (additional gallery images)
      gallery-2.webp
  videos/
    {product-id}/
      demo.mp4

product-documents/       (public bucket - for downloadable PDFs)
  manuals/
    {product-id}.pdf
  brochures/
    {product-id}.pdf
```

**SQL to run in Supabase SQL Editor:**

```sql
-- Create public bucket for images and videos
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-assets', 'product-assets', true);

-- Create public bucket for manuals and brochures
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-documents', 'product-documents', true);

-- RLS: Anyone can view product assets
CREATE POLICY "Public read access for product assets"
ON storage.objects FOR SELECT
TO public
USING (bucket_id IN ('product-assets', 'product-documents'));

-- RLS: Only admins can upload/update/delete
CREATE POLICY "Admins can manage product assets"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id IN ('product-assets', 'product-documents')
  AND public.has_role(auth.uid(), 'admin')
);

CREATE POLICY "Admins can update product assets"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id IN ('product-assets', 'product-documents')
  AND public.has_role(auth.uid(), 'admin')
);

CREATE POLICY "Admins can delete product assets"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id IN ('product-assets', 'product-documents')
  AND public.has_role(auth.uid(), 'admin')
);
```

**What we'll build in the admin panel:**

1. **Image upload component** in the product form -- drag-and-drop or click to upload, with preview
2. **File upload fields** for manual and brochure PDFs
3. Auto-generate the storage path using the product ID
4. Store the resulting public URLs in the products table `image` column (and add new columns for `manual_url`, `brochure_url`, `gallery` if needed)

---

### Recommended Sequence

| Step | Action | Who |
|------|--------|-----|
| 1 | Run the storage bucket SQL above in Supabase SQL Editor | You |
| 2 | Test admin login at `/admin/login` and verify products load at `/admin/products` | You |
| 3 | I switch frontend components to fetch from Supabase | Lovable |
| 4 | I add image/file upload to admin product form | Lovable |
| 5 | Test everything end-to-end | You |

---

### Technical Details

**New/modified files:**
- `src/hooks/useProducts.ts` -- New React Query hooks for fetching categories, series, products
- `src/components/products/CategoryBrowser.tsx` -- Replace static import with Supabase query
- `src/components/products/SeriesExplorer.tsx` -- Replace static import with Supabase query
- `src/pages/SeriesDetail.tsx` -- Replace static import with Supabase query
- `src/components/products/ProductCard.tsx` -- Update field names (`category_id` vs `categoryId`)
- `src/components/products/SeriesBadge.tsx` -- Update to use fetched series data
- `src/pages/admin/Products.tsx` -- Add image upload, file upload fields
- `src/data/products.ts` -- Keep as-is for reference, eventually remove

**Database schema additions needed (run after storage SQL):**
```sql
ALTER TABLE public.products
ADD COLUMN manual_url text,
ADD COLUMN brochure_url text,
ADD COLUMN video_url text,
ADD COLUMN gallery text[] DEFAULT '{}'::text[];
```

