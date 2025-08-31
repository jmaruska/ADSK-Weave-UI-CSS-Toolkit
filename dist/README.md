# Autodesk Weave UI - Distribution Bundles

Production-ready CSS bundles optimized for Autodesk add-in development. All bundles include compatibility fixes for Autodesk Chromium environments.

## 🚀 Quick Start

Choose the bundle that matches your needs:

```html
<!-- For most add-ins (recommended) -->
<link rel="stylesheet" href="dist/weave-ui-standard.min.css">

<!-- For production add-ins like Renamer -->
<link rel="stylesheet" href="dist/weave-ui-production-addin.min.css">

<!-- For simple add-ins -->
<link rel="stylesheet" href="dist/weave-ui-minimal.min.css">
```

## 📦 Component Bundles

### **weave-ui-minimal** (89KB minified)
**Perfect for:** Simple add-ins with basic forms and buttons

**Includes:**
- ✅ Core system (reset, variables, themes, fonts, typography)
- ✅ Basic layouts (grid, spacing)
- ✅ Essential components (buttons, forms, panels)
- ✅ Theme-aware scrollbars

**Modules:**
```
base/reset.css
base/variables.css
themes/weave-ui-themes.css
base/fonts.css
base/typography.css
layouts/grid.css
layouts/spacing.css
components/buttons.css
components/forms.css
components/panels.css
components/scrollbars.css
```

### **weave-ui-standard** (106KB minified) ⭐ **Recommended**
**Perfect for:** Most typical add-ins including Renamer-style interfaces

**Includes:**
- ✅ Everything in minimal bundle
- ✅ Advanced layouts (layout helpers)
- ✅ Interactive components (accordions, dropdowns)
- ✅ Progress indicators

**Additional modules:**
```
layouts/weave-ui-layout.css
components/accordions.css
components/dropdowns.css
components/progress.css
```

### **weave-ui-complete** (119KB minified)
**Perfect for:** Full-featured applications and complex add-ins

**Includes:**
- ✅ Everything in standard bundle
- ✅ Advanced layouts (palettes)
- ✅ Complex components (tabs, toolbars)

**Additional modules:**
```
layouts/palettes.css
components/tabs.css
components/toolbars.css
```

### **weave-ui-production-addin** (79KB minified) 🎯 **Optimized**
**Perfect for:** Production add-ins like Renamer with specific requirements

**Custom bundle includes:**
- ✅ Core system (reset, variables, themes, fonts, typography)
- ✅ Essential layouts (grid, spacing, layout helpers)
- ✅ Key components (buttons, forms, panels, accordions)
- ✅ Theme-aware scrollbars
- ✅ Essential icons (UI base + widgets)

**Modules:**
```
base/reset.css
base/variables.css
themes/weave-ui-themes.css
base/fonts.css
base/typography.css
layouts/grid.css
layouts/spacing.css
layouts/weave-ui-layout.css
components/buttons.css
components/forms.css
components/panels.css
components/accordions.css
components/scrollbars.css
components/icons-ui-base.css
components/icons-ui-widgets.css
```

## 🎨 Icon Bundles

### **weave-ui-icons-basic** (356KB minified)
**Includes:**
- ✅ Base icon system
- ✅ 163 responsive icons (auto-scale with density)
- ✅ 12px status icons (error, warning, success, etc.)

**Modules:**
```
components/icons-ui-base.css
components/icons-responsive.css
```

### **weave-ui-icons-complete** (374KB minified)
**Includes:**
- ✅ Everything in basic icon bundle
- ✅ 29 UI widget icons (carets, arrows, interface elements)

**Additional modules:**
```
components/icons-ui-widgets.css
```

## 🎯 Bundle Selection Guide

| Add-in Type | Recommended Bundle | Size | Use Case |
|-------------|-------------------|------|----------|
| **Simple Form Tool** | `weave-ui-minimal.min.css` | 89KB | Basic inputs, buttons, simple layout |
| **Typical Add-in** | `weave-ui-standard.min.css` | 106KB | Forms, accordions, dropdowns, progress |
| **Complex Application** | `weave-ui-complete.min.css` | 119KB | Tabs, toolbars, advanced layouts |
| **Production Optimized** | `weave-ui-production-addin.min.css` | 79KB | Renamer-style with essential icons |

## ✨ Production Features

All bundles include:

- ✅ **Autodesk Chromium Compatible** - No modern CSS functions that break in embedded browsers
- ✅ **Theme-Aware Scrollbars** - Custom scrollbars that adapt to light/dark themes
- ✅ **Add-in Optimized** - Grid layouts work perfectly in 350px wide panels
- ✅ **Hardcoded RGBA Values** - All transparency effects work in production
- ✅ **Optimized Spacing** - Accordion and input group spacing tuned for add-ins
- ✅ **Zero Dependencies** - Pure CSS, no external requirements

## 📋 Usage Examples

### Basic Setup
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <link rel="stylesheet" href="dist/weave-ui-standard.min.css">
    <script src="src/js/weave-ui-controller.js"></script>
</head>
<body class="theme-dark-blue density-high adsk-container--surface">
    <!-- Your add-in content -->
</body>
</html>
```

### With Icons
```html
<head>
    <link rel="stylesheet" href="dist/weave-ui-standard.min.css">
    <link rel="stylesheet" href="dist/weave-ui-icons-basic.min.css">
</head>
```

### Production Add-in (All-in-One)
```html
<head>
    <!-- Single bundle with components + essential icons -->
    <link rel="stylesheet" href="dist/weave-ui-production-addin.min.css">
</head>
```

## 🔄 Updating Bundles

To regenerate these bundles from source:

```bash
# From project root
python3 tools/bundle-generator.py all

# Or specific bundles
python3 tools/bundle-generator.py standard
python3 tools/bundle-generator.py minimal
```

## 🌐 Browser Support

- **Autodesk Chromium** - Fully tested ✅
- **Chrome/Edge** 70+
- **Firefox** 75+
- **Safari** 12+

---

**Generated:** August 31, 2025  
**Source:** ADSK-CSS v2.0 Production Release
