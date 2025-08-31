# AI Assistant Project Reference

**Project**: Autodesk Weave UI CSS Toolkit  
**Version**: 1.0 Production Ready  
**Purpose**: Complete CSS component library implementing Autodesk Weave Design System  
**Target**: Autodesk add-ins, internal tools, design system implementations  

## 🤖 AI Assistant Quick Start

This document provides everything an AI assistant needs to understand and work with the ADSK-CSS project effectively.

---

## 📋 Project Overview

### **What This Is**
- Production-ready CSS toolkit for Autodesk applications
- Modular architecture with 196 icons and 12+ component categories
- Zero external dependencies (pure HTML/CSS/JS)
- Follows Autodesk Weave Design System specifications

### **What This Is Not**
- Not a JavaScript framework (React, Vue, etc.)
- Not a complete application template
- Not dependent on build tools (works standalone)

---

## 🗂️ File Structure Knowledge

```
ADSK-CSS/
├── 📄 adsk-weave-ui-toolkit.html         # Main demo/reference (IMPORTANT)
├── 📄 adsk-weave-ui-icon-library.html    # Icon browser (IMPORTANT)
├── 
├── 🛠️ tools/                             # Development tools
│   └── bundle-generator.py               # CSS bundle generator (IMPORTANT)
├── 📖 README.md                          # Project overview
├── 
├── 📁 src/                               # Source files (CORE)
│   ├── base/                             # Foundation (REQUIRED)
│   │   ├── reset.css                     # CSS reset
│   │   ├── variables.css                 # CSS custom properties
│   │   ├── fonts.css                     # Autodesk fonts
│   │   └── typography.css                # Text styles
│   ├── themes/                           # Theme system
│   │   └── weave-ui-themes.css          # 3 themes: light-gray, dark-gray, dark-blue
│   ├── layouts/                          # Layout utilities
│   │   ├── grid.css                      # Container/grid system
│   │   ├── spacing.css                   # Utility classes
│   │   └── weave-ui-layout.css          # Layout helpers
│   ├── components/                       # UI components
│   │   ├── buttons.css                   # Button variants
│   │   ├── forms.css                     # Inputs, checkboxes, radios
│   │   ├── accordions.css               # Collapsible sections
│   │   ├── dropdowns.css                # Select menus
│   │   ├── tabs.css                     # Tab navigation
│   │   ├── panels.css                   # Cards, containers
│   │   ├── progress.css                 # Progress bars/rings
│   │   ├── icons-ui-base.css            # Icon system base
│   │   ├── icons-responsive.css         # 163 responsive icons
│   │   └── icons-ui-widgets.css         # 29 UI widget icons
│   └── js/                              # JavaScript
│       └── weave-ui-controller.js       # Main controller (enhanced accordion API)
├── 
├── 📁 examples/                          # Real implementations
│   ├── Renamer.html                     # Production add-in (modular CSS)
│   └── Renamer-optimized.html          # Production add-in (bundled CSS)
├── 
├── 📁 docs/                             # Documentation
│   ├── ai-reference/                    # AI assistant onboarding
│   │   └── AI_CONTEXT.md               # This file - complete project context
│   ├── BUILD_STRATEGY.md               # Modular vs bundled approach
│   ├── DEVELOPMENT.md                  # Development standards
│   └── PROJECT_STATUS.md               # Current state
└── 
└── 📁 deprecated/                       # Legacy files (preserved for reference)
```

---

## 🎯 Core Concepts

### **CSS Architecture**
- **BEM Methodology**: `.adsk-component__element--modifier`
- **CSS Custom Properties**: Extensive use for theming
- **Modular Design**: Each component is self-contained
- **No Preprocessors**: Pure CSS for maximum compatibility

### **Naming Convention**
```css
/* Component base */
.adsk-btn { }

/* Element */
.adsk-btn__icon { }

/* Modifier */
.adsk-btn--solid { }
.adsk-btn--outline { }
.adsk-btn--flat { }

/* State */
.adsk-btn:hover { }
.adsk-btn:disabled { }
```

### **Theme System**
```html
<body class="theme-light-gray density-medium">   <!-- General apps -->
<body class="theme-dark-gray density-medium">    <!-- Professional tools -->
<body class="theme-dark-blue density-high">      <!-- CAD applications -->
```

### **Icon System** (196 total icons)
1. **Responsive Icons** (163): Auto-scale 16px→24px based on density
2. **Status Icons** (4): Fixed sizes (12px, 20px) for alerts/status
3. **UI Widgets** (29): Interface elements with size variants (xs, s, m, l)

---

## 💡 Development Patterns

### **CSS Import Order** (CRITICAL)
```html
<!-- 1. Foundation (Required) -->
<link rel="stylesheet" href="src/base/reset.css">
<link rel="stylesheet" href="src/base/variables.css">
<link rel="stylesheet" href="src/themes/weave-ui-themes.css">
<link rel="stylesheet" href="src/base/fonts.css">
<link rel="stylesheet" href="src/base/typography.css">

<!-- 2. Layout System -->
<link rel="stylesheet" href="src/layouts/grid.css">
<link rel="stylesheet" href="src/layouts/spacing.css">
<link rel="stylesheet" href="src/layouts/weave-ui-layout.css">

<!-- 3. Components (as needed) -->
<link rel="stylesheet" href="src/components/buttons.css">
<link rel="stylesheet" href="src/components/forms.css">
<!-- etc. -->

<!-- 4. JavaScript -->
<script src="src/js/weave-ui-controller.js"></script>
```

### **Bundle Generation**
```bash
# Standard bundle (most common)
python3 tools/bundle-generator.py standard

# See all options
python3 tools/bundle-generator.py list

# Build all bundles
python3 tools/bundle-generator.py all
```

### **Component Usage Examples**
```html
<!-- Button -->
<button class="adsk-btn adsk-btn--solid">Primary Action</button>

<!-- Form Control -->
<div class="adsk-form-group">
    <label class="adsk-label">Your Label</label>
    <div class="adsk-input-box">
        <input type="text" class="adsk-input-field" placeholder="Enter text">
    </div>
</div>

<!-- Accordion -->
<div class="adsk-accordion">
    <div class="adsk-accordion-item">
        <div class="adsk-accordion-header">
            <button class="adsk-accordion-button" data-target="#content" data-open>
                <span class="adsk-accordion-icon adsk-icon icon-caret-right-m"></span>
                <span class="adsk-accordion-title">Section Title</span>
            </button>
        </div>
        <div id="content" class="adsk-accordion-content">Content here</div>
    </div>
</div>

<!-- Icon Usage -->
<span class="adsk-icon icon-settings"></span>         <!-- Responsive icon -->
<span class="adsk-icon icon-error-12"></span>         <!-- Status icon -->
<span class="adsk-icon icon-caret-down-m"></span>     <!-- UI widget icon -->
```

---

## 🛠️ AI Assistant Guidelines

### **When Helping with Components**
1. **Always check the demo files first**: `adsk-weave-ui-toolkit.html` has live examples
2. **Follow CSS import order**: Foundation → Layout → Components → JS
3. **Use proper BEM naming**: `.adsk-component__element--modifier`
4. **Include accessibility**: ARIA labels, semantic markup
5. **Reference existing patterns**: Don't invent new component structures

### **When Helping with Builds**
1. **Recommend bundles for production**: Use tools/bundle-generator.py
2. **Keep modular for development**: Individual CSS files for debugging
3. **Standard bundle for most add-ins**: 109KB covers 90% of needs
4. **Icons are optional**: Large file size, include only if needed

### **When Helping with Themes**
1. **Use CSS custom properties**: `var(--adsk-color-text-primary)`
2. **Follow density guidelines**: `high` for CAD, `medium` for general
3. **Test across all themes**: light-gray, dark-gray, dark-blue
4. **Body classes control everything**: `theme-* density-*`

### **Common Requests & Solutions**
- **"Add a new component"** → Check if existing component can be modified first
- **"Style is broken"** → Verify CSS import order and theme/density classes
- **"Icons not working"** → Check icon CSS files are included and class names match
- **"Performance issues"** → Switch from modular to bundled CSS
- **"Add-in integration"** → Use Renamer.html examples as template

### **File Modification Guidelines**
- **src/ files**: Core library, modify carefully, test across demos
- **examples/ files**: Safe to modify, these are implementation examples
- **deprecated/ files**: Don't modify, these are archived
- **docs/ files**: Update when making architectural changes

---

## 🎁 Key Deliverables

### **For Developers**
- `adsk-weave-ui-toolkit.html` - Interactive component reference
- `adsk-weave-ui-icon-library.html` - Searchable icon library
- `examples/Renamer.html` - Real add-in implementation
- `docs/BUILD_STRATEGY.md` - Production deployment guide

### **For Production**
- `dist/weave-ui-standard.min.css` - Optimized bundle (109KB)
- `src/js/weave-ui-controller.js` - JavaScript controller (3KB)
- Individual src/ files for modular development

---

## 🔍 Testing & Validation

### **Browser Compatibility**
- Chrome/Edge 88+
- Firefox 85+
- Safari 14+

### **Test Scenarios**
1. All three themes (light-gray, dark-gray, dark-blue)
2. Both densities (high, medium)
3. Form validation states (normal, error, disabled)
4. Icon scaling across density changes
5. Accordion expand/collapse functionality

### **Quality Checklist**
- ✅ CSS validates (no syntax errors)
- ✅ Accessible markup (ARIA, semantic HTML)
- ✅ Responsive behavior (icons scale properly)
- ✅ Theme compatibility (all custom properties resolve)
- ✅ Performance (reasonable file sizes)

---

## 🚀 Production Deployment

### **Add-in Development**
```html
<!DOCTYPE html>
<html>
<head>
    <!-- Production bundle -->
    <link rel="stylesheet" href="dist/weave-ui-standard.min.css">
    <script src="src/js/weave-ui-controller.js"></script>
</head>
<body class="theme-dark-blue density-high">
    <div class="adsk-container adsk-container--addin">
        <!-- Your add-in content -->
    </div>
</body>
</html>
```

### **Bundle Recommendations**
- **Simple add-ins**: Minimal bundle (26KB)
- **Most add-ins**: Standard bundle (109KB) ← RECOMMENDED
- **Complex apps**: Complete bundle (180KB)
- **Icons**: Basic bundle (45KB) or Complete (85KB)

---

## 💬 Communication Tips

When working with developers on this project:
- Reference component names using proper CSS classes
- Always specify theme and density context
- Provide working code examples, not just descriptions
- Reference the demo files for visual clarification
- Consider both modular (development) and bundled (production) approaches

This toolkit is production-ready and well-documented. Help developers leverage its full potential! 🎯
