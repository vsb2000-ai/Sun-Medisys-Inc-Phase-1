

## Revamp: R&D Cycle Section -- Add Downward Arrow Connectors

### What Changes
The current R&D Cycle section displays four steps as a simple vertical list separated by dividers. We'll replace the dividers with downward-pointing arrows between each step, visually reinforcing the lifecycle flow from one phase to the next -- while keeping the same vertical list layout.

### Design Approach
- Remove the `divide-y divide-border` divider styling from the container.
- Between each step (not after the last one), insert a small downward arrow icon using Lucide's `ArrowDown` or `ChevronDown` icon.
- The arrow will be aligned with the icon column (left side), sitting vertically between two step icons to create a clear top-to-bottom flow.
- The arrows will be styled in a subtle muted color (e.g., `text-secondary/40`) so they guide the eye without overpowering the content.
- Spacing will be adjusted slightly so arrows sit naturally between steps.

### Visual Structure

```text
  [Icon]  Conceptualization & Research
            Description text...
    |
    v
  [Icon]  Prototyping & Simulation
            Description text...
    |
    v
  [Icon]  Iterative Clinical Testing
            Description text...
    |
    v
  [Icon]  Final Performance Validation
            Description text...
```

### Technical Details

**File: `src/components/about/RnDCycle.tsx`**

1. Import `ChevronDown` from `lucide-react`.
2. Remove `divide-y divide-border` from the steps container `div`.
3. Update the `.map()` rendering to insert an arrow connector element after each step except the last:
   - The arrow will be a small `ChevronDown` icon wrapped in a `div` that is aligned to the left icon column using the same `flex` + padding structure.
   - Arrow styling: `text-secondary/40`, sized around `h-5 w-5`, centered under the icon column.
4. Adjust vertical padding on steps (keep `py-6` or similar) so the arrows sit comfortably between items.

No other files need to change. The layout remains a vertical list -- only the visual connectors between steps are added.

