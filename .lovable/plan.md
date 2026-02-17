## Fix: Uniform Category Card Layout

### Problem

The current code splits categories into two separate grids:

- **Top row**: 3-column grid at full container width
- **Bottom rows**: 2-column grid capped at `max-w-4xl`

This causes bottom-row cards to be wider than top-row cards, creating an inconsistent layout.

### Solution

Replace the two separate grids with a **single 3-column grid** that holds all categories. All cards will automatically have identical dimensions regardless of how many there are. If there are 5 categories, the last row will simply have 2 cards with an empty slot — but the cards themselves stay the same size.

Additionally, the text area will use `line-clamp` to prevent longer descriptions from stretching cards taller than others.

### Changes

**File: `src/components/ProductCategories.tsx**`

- Remove the `topRow` / `bottomRow` splitting logic
- Use one `grid md:grid-cols-2 lg:grid-cols-3 gap-8` for all categories
- Add `line-clamp-3` on the description paragraph so all cards stay uniform height  
  
Make sure it doesnt break the design  
