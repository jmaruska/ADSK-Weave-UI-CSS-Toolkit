# Autodesk Weave UI - Icon System

## Overview

The Autodesk Weave UI Icon System provides a comprehensive collection of 196 icons designed for consistent user interfaces across Autodesk applications and add-ins.

## Icon Categories

### 1. Responsive Icons (163 pairs)
Auto-responsive icons that automatically switch between 16px and 24px artwork based on density context:
- **High Density**: 16px variants for compact CAD interfaces
- **Medium Density**: 24px variants for general applications

**Usage:**
```html
<span class="adsk-icon icon-settings"></span>
<!-- Automatically shows 16px in high density, 24px in medium density -->
```

### 2. Status Icons (4 fixed sizes)
Fixed-size status indicators for alerts and notifications:
- `icon-alert-12` (12px)
- `icon-complete-12` (12px) 
- `icon-error-12` (12px)
- `icon-alert-20` (20px)

**Usage:**
```html
<span class="adsk-icon icon-error-12"></span>
<!-- Always renders at 12px regardless of density -->
```

### 3. UI Widget Icons (29 variations)
Interface elements with multiple size variants:
- Carets: `xs`, `s`, `m` sizes
- Checkmarks: `xs`, `s` sizes  
- Close buttons: `xs`, `s`, `m`, `l` sizes
- And more...

**Usage:**
```html
<span class="adsk-icon icon-caret-down-m"></span>
<!-- Specific size variant -->
```

## Implementation

Icons are implemented as CSS mask-image data URIs for:
- ✅ Perfect color theming (inherit text color)
- ✅ Crisp rendering at any size
- ✅ No external dependencies
- ✅ Optimal performance

## Icon Reference

For a complete searchable reference of all available icons, see:
- **[Complete Icon System](../complete-icon-system.html)** - Interactive icon browser

## Development

Icons are converted from SVG to CSS using the conversion script in `deprecated/svg-to-css-converter.py`. All original SVG files are preserved in `src/icons/` for reference and future updates.