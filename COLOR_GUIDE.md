# Color Configuration Guide

## Centralized Color System

All accent colors are now centralized in the Tailwind configuration file. To change the accent color across the entire site, you only need to edit **one file**: `tailwind.config.js`.

## How to Change the Accent Color

1. Open `tailwind.config.js`
2. Find the `accent` color definition in the `colors` section (around line 32)
3. Update the color values to your desired palette

### Example: Changing to a Blue Accent

```javascript
'accent': {
  50: '#eff6ff',
  100: '#dbeafe',
  200: '#bfdbfe',
  300: '#93c5fd',
  400: '#60a5fa',
  500: '#3b82f6',  // Primary accent color
  600: '#2563eb',
  700: '#1d4ed8',
  800: '#1e40af',
  900: '#1e3a8a',
  950: '#172554',
}
```

### Example: Changing to a Red Accent

```javascript
'accent': {
  50: '#fef2f2',
  100: '#fee2e2',
  200: '#fecaca',
  300: '#fca5a5',
  400: '#f87171',
  500: '#ef4444',  // Primary accent color
  600: '#dc2626',
  700: '#b91c1c',
  800: '#991b1b',
  900: '#7f1d1d',
  950: '#450a0a',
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

- The `amber` color palette is still defined for backward compatibility, but new code should use `accent`
- After changing colors, restart your dev server to see the changes
- The selection color in `index.css` uses the accent-500 color directly. If you change the accent color, update line 27 in `src/index.css` to match your new `accent-500` value

