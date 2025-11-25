# Color Configuration Guide

## Centralized Color System

All accent colors are now centralized in the CSS file using Tailwind v4's `@theme` directive. To change the accent color across the entire site, you only need to edit **one file**: `src/index.css`.

## How to Change the Accent Color

1. Open `src/index.css`
2. Find the `@theme` block (around lines 3-16)
3. Update the `--color-accent-*` CSS custom property values to your desired palette

### Example: Changing to a Blue Accent

```css
@theme {
  --color-accent-50: #eff6ff;
  --color-accent-100: #dbeafe;
  --color-accent-200: #bfdbfe;
  --color-accent-300: #93c5fd;
  --color-accent-400: #60a5fa;
  --color-accent-500: #3b82f6;  /* Primary accent color */
  --color-accent-600: #2563eb;
  --color-accent-700: #1d4ed8;
  --color-accent-800: #1e40af;
  --color-accent-900: #1e3a8a;
  --color-accent-950: #172554;
}
```

### Example: Changing to a Red Accent

```css
@theme {
  --color-accent-50: #fef2f2;
  --color-accent-100: #fee2e2;
  --color-accent-200: #fecaca;
  --color-accent-300: #fca5a5;
  --color-accent-400: #f87171;
  --color-accent-500: #ef4444;  /* Primary accent color */
  --color-accent-600: #dc2626;
  --color-accent-700: #b91c1c;
  --color-accent-800: #991b1b;
  --color-accent-900: #7f1d1d;
  --color-accent-950: #450a0a;
}
```

## Color Usage

All components now use the `accent-*` color classes instead of `amber-*`:

- `text-accent-500` - Primary text color
- `bg-accent-500` - Primary background color
- `border-accent-500` - Primary border color
- `hover:text-accent-500` - Hover text color
- `hover:bg-accent-400` - Hover background (lighter shade)
- `bg-accent-500/5` - Very light background with opacity

## Files Updated

All component files have been updated to use `accent-*` classes:
- `src/components/Layout.tsx`
- `src/components/Hero.tsx`
- `src/components/About.tsx`
- `src/components/Gallery.tsx`
- `src/components/FAQ.tsx`
- `src/components/Contact.tsx`
- `src/index.css` (selection color)

## Notes

- This project uses **Tailwind CSS v4**, which defines colors in the `@theme` block in CSS, not in the JavaScript config file
- After changing colors, restart your dev server to see the changes
- The selection color in `index.css` uses `var(--color-accent-500)`, so it will automatically update when you change the accent color
- All components use `accent-*` utility classes (e.g., `text-accent-500`, `bg-accent-500`, `border-accent-500`)

