# Development Guide

## Project Structure

### Source Organization
```
src/
├── base/           # Foundation styles (required)
│   ├── reset.css
│   ├── variables.css
│   ├── fonts.css
│   └── typography.css
├── themes/         # Theme system
│   └── weave-ui-themes.css
├── layouts/        # Layout utilities
│   ├── grid.css
│   ├── spacing.css
│   └── weave-ui-layout.css
├── components/     # UI components
│   ├── buttons.css
│   ├── forms.css
│   ├── panels.css
│   ├── accordions.css
│   ├── dropdowns.css
│   ├── tabs.css
│   └── progress.css
└── js/            # JavaScript
    └── weave-ui-controller.js
```

## CSS Import Order

Always follow this order for consistent styling:

1. **Core System** (Required)
   - reset.css
   - variables.css  
   - weave-ui-themes.css
   - fonts.css
   - typography.css

2. **Layout System**
   - grid.css
   - spacing.css
   - weave-ui-layout.css

3. **Components** (as needed)
   - Include component CSS files as required

4. **JavaScript**
   - weave-ui-controller.js

## Adding New Components

1. Create component CSS file in `src/components/`
2. Follow BEM naming: `.adsk-component__element--modifier`
3. Use CSS custom properties for theming
4. Add examples to main demo
5. Update documentation

## Icon System

- SVG sources: `src/icons/`
- Converted to CSS: automatic via data URIs
- Three categories: responsive, status, ui-widgets
- Conversion script: `deprecated/svg-to-css-converter.py`

## Testing

- Test across all themes: light-gray, dark-gray, dark-blue
- Test both densities: high, medium
- Verify in example applications
- Check accessibility with screen readers

## Browser Support

Target browsers:
- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
