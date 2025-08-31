# Autodesk Weave Icon Library

This directory contains the Autodesk Weave icon collection organized by size and category.

## Directory Structure

```
src/icons/
├── 24px/          # Standard 24px icons
├── 16px/          # Compact 16px icons  
├── 12px/          # Small 12px icons
├── ui/            # UI-specific icons
└── index.md       # This catalog
```

## Naming Convention

Icons follow the pattern: `{icon-name}-{size}.svg`
- **Icon name**: Kebab-case descriptor (e.g., `caret-down`, `add-folder`)
- **Size suffix**: Size or category (`24`, `16`, `12`, `ui`)

## Available Icons (24px)

### Actions
- `add-24.svg` - Plus/add icon
- `edit-24.svg` - Pencil/edit icon  
- `search-24.svg` - Magnifying glass
- `settings-24.svg` - Gear/configuration
- `complete-24.svg` - Checkmark in circle

### Navigation  
- `caret-down-24.svg` - Dropdown arrow

### Status
- `complete-24.svg` - Success/completion indicator

## Available Icons (16px)

### Actions
- `add-16.svg` - Plus/add icon (compact)
- `edit-16.svg` - Pencil/edit icon (compact)
- `search-16.svg` - Magnifying glass (compact)

## Usage Examples

### In HTML
```html
<!-- Standard approach -->
<img src="src/icons/24px/add-24.svg" alt="Add" width="24" height="24">

<!-- In button -->
<button class="adsk-btn adsk-btn--solid">
  <img src="src/icons/16px/add-16.svg" alt="" width="16" height="16">
  Add Item
</button>
```

### As Background Images (CSS)
```css
.icon-add-24 {
  background-image: url('../icons/24px/add-24.svg');
  background-size: 24px 24px;
  background-repeat: no-repeat;
}
```

### Direct SVG Include
```html
<!-- Copy SVG content directly into HTML for maximum control -->
<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" viewBox="0 0 24 24" fill="currentColor">
  <path d="M21 10h-7V3h-4v7H3v4h7.13v7H14v-7h7Z"/>
</svg>
```

## Icon Properties

- **Format**: SVG
- **Fill**: `currentColor` (inherits parent text color)
- **Viewbox**: Normalized to icon size (24x24, 16x16, etc.)
- **Accessibility**: Include appropriate `alt` text or `aria-label`

## Adding New Icons

1. Extract SVG from Weave Storybook or design system
2. Normalize viewBox to match size category
3. Set fill to `currentColor` for theme compatibility  
4. Name using kebab-case + size suffix
5. Update this catalog

## Source

Icons sourced from [Autodesk Weave Design System](https://storybook.weave.autodesk.com/)
