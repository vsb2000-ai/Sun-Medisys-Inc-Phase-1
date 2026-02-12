

# Individual Product Detail Pages

## Overview
Add dedicated product pages for each device, designed with a clean data-driven structure that will easily transition to an admin CMS later. All product-specific data will be stored in a single centralized data file, making it trivial to swap to a database later.

## Page Layout (Top to Bottom)

1. **Breadcrumb Navigation** -- Products > Category > Product Name
2. **Product Hero Section** (two-column layout)
   - Left: Image gallery (1 main image + 3 thumbnails, clickable to swap)
   - Right: Product info stack
     - Series badge
     - Product name + full name subtitle
     - Therapy type tag
     - Certification badges (CE, ISO, etc.)
     - Model number
     - Short description
     - CTA buttons row: "Contact Sales" (primary), "WhatsApp" (outline with icon), "Download Brochure" (outline)
3. **Product Demo Video** -- Embedded video section (placeholder-ready for YouTube/Vimeo URL)
4. **Technical Specifications** -- Clean 2-column key:value grid (6 specs)
5. **Standard Accessories** -- Card grid showing accessory name, quantity, and short description (up to 6)
6. **Inquiry Form** -- Reuse existing InquiryForm component
7. **Related Products** -- Other products from the same series or category

## Data Structure Changes

Extend the `Product` interface in `src/data/products.ts` with new optional fields so existing code doesn't break:

```text
Product (extended)
  +-- fullName: string
  +-- therapyType: string
  +-- certifications: string[]
  +-- modelNumber: string
  +-- images: { main: string, gallery: string[] }
  +-- brochureUrl?: string
  +-- demoVideoUrl?: string
  +-- techSpecs: { key: string, value: string }[]
  +-- accessories: { name: string, quantity: string, description: string }[]
```

All new fields will be optional so existing product card listings continue to work unchanged. Each product in the data array will be populated with sample data for one product (448K TECAR) as a template.

## New Files

| File | Purpose |
|------|---------|
| `src/pages/ProductDetail.tsx` | Page wrapper with breadcrumb, layout, and section composition |
| `src/components/products/ProductGallery.tsx` | Image gallery with main image + thumbnail switching |
| `src/components/products/ProductInfo.tsx` | Right-column info block (name, badges, CTAs) |
| `src/components/products/TechSpecs.tsx` | 2-column specs grid |
| `src/components/products/Accessories.tsx` | Accessories card grid |
| `src/components/products/RelatedProducts.tsx` | Horizontal row of related ProductCards |

## Modified Files

| File | Change |
|------|--------|
| `src/data/products.ts` | Extend Product interface + add detail data for 448K TECAR as sample |
| `src/App.tsx` | Add route `/products/:productId` |
| `src/components/products/ProductCard.tsx` | Link card to `/products/:productId` instead of `/contact` |

## Routing

- New route: `/products/:productId`
- ProductCard "Inquire Now" button becomes "View Details" linking to the product page
- Product page has its own CTAs for sales contact

## Admin-Ready Design Decisions

- All product detail data lives in one flat array in `src/data/products.ts` -- swapping to a Supabase query later requires changing only the data source, not the components
- Each section component receives props (not hardcoded data), making them reusable
- Image URLs are stored as strings, ready to point to Supabase Storage when the admin CMS is built
- Video and brochure URLs are optional fields, so products without them simply skip those sections

## Technical Notes

- Image gallery uses React state for active image (no extra dependencies)
- WhatsApp CTA links to `https://wa.me/919811567982?text=...` with product name pre-filled
- Brochure download uses a simple anchor tag with `download` attribute
- Demo video renders as an iframe (YouTube embed) or is hidden if no URL is provided
- All new components follow the existing design system (Plus Jakarta Sans, heading/primary/secondary colors, rounded corners, shadow patterns)
