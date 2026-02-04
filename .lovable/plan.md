
# Homepage Implementation Plan (Final)

## Overview
Build the Sun Medisys Inc. homepage following the provided design reference with a clean, minimal aesthetic focused on lead generation and product discovery.

---

## Step 1: Design System Setup

### Color Variables (CSS)
- **Primary**: #3058B7 (deep blue for buttons, accents)
- **Secondary**: #21B9F2 (bright blue for highlights)
- **Headings**: #110C2F (dark navy for titles)
- **Body Text**: #676767 (gray for paragraphs)

### Font
- **Plus Jakarta Sans** from Google Fonts
- Typography scale for headings and body text

---

## Step 2: Navigation Bar

- Company logo on the left
- Menu items: **Home, Products, About Us, Contact Us**
- "Inquiry Form" CTA button (primary blue)
- Mobile hamburger menu
- **Standard navigation (non-sticky)**

---

## Step 3: Hero Section

- "MADE IN INDIA 🇮🇳" badge
- Headline with italic styling
- Description paragraph
- Two CTAs: "Get Product Price" + "Explore Catalog"
- Stats bar: 10K+ Units | 15+ Years | 2 Year Warranty | ISO, CE Certified
- Product image with floating testimonial card

---

## Step 4: Featured Products Section

- Section heading with subtitle
- 3 product cards with image, name, description, and link

---

## Step 5: Product Categories Section

- 6 category cards in responsive grid
- TENS, Ultrasound, LASER, IFT, Special Therapy equipment

---

## Step 6: Why Choose Sun Medisys

- 4 feature cards: Premium Build, Cost Effective, Easy Service, Global Shipping

---

## Step 7: Testimonials Section

- Star rating display (4.9/5)
- Quote card with testimonial
- Author details

---

## Step 8: Inquiry Form (Simplified)

### Form Fields (Minimal & Essential)
1. **Full Name*** (text)
2. **Email** (email) - *Either email or phone required*
3. **Phone/WhatsApp Number** (tel) - *Either email or phone required*
4. **Country*** (dropdown)
5. **Product Category of Interest*** (dropdown: TENS, Ultrasound, LASER, IFT, Special Therapy, Multiple/Other)
6. **Message** (textarea, optional)
7. **"Request Callback"** submit button

### Contact Display
- Phone number, Email, WhatsApp link

---

## Step 9: Footer

- 4-column layout: Company Info, Products, Quick Links, Company
- Social icons
- Copyright and legal links

---

## Components to Create

1. `Navbar.tsx`
2. `HeroSection.tsx`
3. `FeaturedProducts.tsx`
4. `ProductCategories.tsx`
5. `WhyChooseUs.tsx`
6. `Testimonials.tsx`
7. `InquiryForm.tsx`
8. `Footer.tsx`

---

## Next Steps After Homepage

1. Product listing page
2. Individual product page
3. About Us page
4. Contact page
5. Supabase integration
