# Autodesk Weave UI - CSS Toolkit

A comprehensive CSS component library implementing the Autodesk Weave Design System for building consistent, accessible user interfaces in Autodesk add-ins and applications. **Production-ready and optimized for Autodesk Chromium environments.**

## 🚀 Quick Start

Include the modular CSS files in your HTML:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Core System (Required) -->
    <link rel="stylesheet" href="src/base/reset.css">
    <link rel="stylesheet" href="src/base/variables.css">
    <link rel="stylesheet" href="src/themes/weave-ui-themes.css">
    <link rel="stylesheet" href="src/base/fonts.css">
    <link rel="stylesheet" href="src/base/typography.css">
    
    <!-- Layout System -->
    <link rel="stylesheet" href="src/layouts/grid.css">
    <link rel="stylesheet" href="src/layouts/spacing.css">
    <link rel="stylesheet" href="src/layouts/weave-ui-layout.css">
    
    <!-- Components (Include as needed) -->
    <link rel="stylesheet" href="src/components/buttons.css">
    <link rel="stylesheet" href="src/components/forms.css">
    <link rel="stylesheet" href="src/components/panels.css">
    <link rel="stylesheet" href="src/components/accordions.css">
    <link rel="stylesheet" href="src/components/scrollbars.css">
    <!-- Optional components -->
    <!-- <link rel="stylesheet" href="src/components/dropdowns.css"> -->
    <!-- <link rel="stylesheet" href="src/components/tabs.css"> -->
    <!-- <link rel="stylesheet" href="src/components/progress.css"> -->
    
    <!-- Icon System -->
    <link rel="stylesheet" href="src/components/icons-ui-base.css">
    <link rel="stylesheet" href="src/components/icons-ui-widgets.css">
    <!-- <link rel="stylesheet" href="src/components/icons-responsive.css"> -->
    
    <!-- JavaScript Controller (Required) -->
    <script src="src/js/weave-ui-controller.js"></script>
</head>
<body class="theme-dark-blue density-high adsk-container--surface">
    <!-- Your add-in content here -->
</body>
</html>
```

## � Live Documentation

- **[Component Showcase](adsk-weave-ui-toolkit.html)** - Interactive examples of all components
- **[Icon Library](adsk-weave-ui-icon-library.html)** - Complete icon reference with search
## 📁 Project Structure

```
ADSK-CSS/
├── README.md                           # This file
├── adsk-weave-ui-toolkit.html         # 🎨 Main component showcase (LIVE DEMO)
├── adsk-weave-ui-icon-library.html    # 📚 Icon library reference (LIVE DEMO)
├── package.json                       # Project metadata
├── cleanup.sh                         # Development utility
├── tools/                             # Development tools
│   └── bundle-generator.py            # CSS bundle generator
├── src/                               # 🎯 Source files (modular)
│   ├── base/                          # Foundation styles
│   │   ├── reset.css                  # CSS reset
│   │   ├── variables.css              # CSS custom properties
│   │   ├── fonts.css                  # Font definitions
│   │   └── typography.css             # Typography styles
│   ├── themes/                        # 🎨 Theme system
│   │   └── weave-ui-themes.css        # Light/dark theme definitions (production-ready)
│   ├── layouts/                       # Layout utilities
│   │   ├── grid.css                   # Grid system (add-in optimized)
│   │   ├── spacing.css                # Spacing utilities
│   │   ├── palettes.css               # Palette layouts
│   │   └── weave-ui-layout.css        # Layout helpers
│   ├── components/                    # 🧩 UI components
│   │   ├── buttons.css                # Button styles
│   │   ├── forms.css                  # Form controls (input groups optimized)
│   │   ├── panels.css                 # Panel/card components
│   │   ├── accordions.css             # Accordion components (spacing optimized)
│   │   ├── scrollbars.css             # Theme-aware scrollbars (NEW)
│   │   ├── dropdowns.css              # Dropdown menus
│   │   ├── tabs.css                   # Tab navigation
│   │   ├── progress.css               # Progress indicators
│   │   ├── toolbars.css               # Toolbar components
│   │   ├── icons-ui-base.css          # Base icon system
│   │   ├── icons-responsive.css       # Responsive icons
│   │   └── icons-ui-widgets.css       # UI widget icons
│   ├── js/                           # JavaScript
│   │   └── weave-ui-controller.js     # Main controller
│   └── icons/                        # SVG icon assets
│       ├── 12px/                     # 12px status icons
│       ├── 16px/                     # 16px icon variants
│       ├── 20px/                     # 20px icon variants
│       ├── 24px/                     # 24px icon variants
│       └── ui/                       # UI widget icons
├── demo/                             # Demo-specific code
│   └── js/demo.js                    # Demo functionality
├── docs/                            # 📖 Documentation
│   ├── ai-reference/                # AI assistant onboarding
│   │   └── AI_CONTEXT.md            # Complete project context for AI
│   ├── BUILD_STRATEGY.md            # Modular vs bundled approach
│   ├── DEVELOPMENT.md               # Development standards
│   ├── ICON_SYSTEM.md               # Icon system documentation
│   └── PROJECT_STATUS.md            # Current project state
└── deprecated/                      # Legacy/unused files
```
```

## 🎨 Component Library

### **Input Groups** (Updated)
```html
<!-- Prefix/Suffix Input Pattern -->
<div class="adsk-form-group">
    <label for="prefixString" class="adsk-label">Prefix</label>
    <div class="adsk-input-group">
        <div class="adsk-input-box">
            <input type="text" id="prefixString" class="adsk-input-field" placeholder="Prefix">
        </div>
        <button class="adsk-btn adsk-btn--outline">Add</button>
    </div>
</div>
```

### **Accordions** (Updated)
```html
<div class="adsk-accordion">
    <div class="adsk-accordion-item">
        <div class="adsk-accordion-header">
            <button class="adsk-accordion-button" type="button" data-target="#content">
                <span class="adsk-accordion-icon adsk-icon icon-caret-right-m"></span>
                <span class="adsk-accordion-title">Section Title</span>
            </button>
        </div>
        <div id="content" class="adsk-accordion-content">
            <!-- Optimized padding for content -->
            <p>Accordion content with improved spacing</p>
        </div>
    </div>
</div>
```

### **Buttons**
```html
<!-- Primary Button -->
<button class="adsk-btn adsk-btn--solid">Primary Action</button>

<!-- Secondary Button -->
<button class="adsk-btn adsk-btn--outline">Secondary Action</button>

<!-- Icon Button -->
<button class="adsk-btn adsk-btn--solid adsk-btn--icon">
    <span class="adsk-icon icon-settings"></span>
</button>
```

### **Form Controls**
```html
<!-- Text Input -->
<div class="adsk-form-group">
    <label class="adsk-label">Label</label>
    <div class="adsk-input-box">
        <input type="text" class="adsk-input-field" placeholder="Enter text">
    </div>
</div>

<!-- Dropdown -->
<div class="adsk-dropdown">
    <button class="adsk-dropdown-button">
        <span>Select option...</span>
    </button>
    <div class="adsk-dropdown-content">
        <div class="adsk-dropdown-item" data-value="option1">Option 1</div>
        <div class="adsk-dropdown-item" data-value="option2">Option 2</div>
    </div>
</div>
```

### **Icons**
```html
<!-- Responsive Icon (auto-scales with density) -->
<span class="adsk-icon icon-settings"></span>

<!-- Fixed Size Status Icon -->
<span class="adsk-icon icon-error-12"></span>

<!-- UI Widget Icon -->
<span class="adsk-icon icon-caret-down-m"></span>
```

## 🚀 Production Ready

### **Autodesk Chromium Compatibility**
This toolkit has been fully optimized for Autodesk's embedded Chromium environment:

- ✅ **Modern CSS Converted**: All `rgb(from var())` syntax converted to hardcoded RGBA values
- ✅ **Theme-Aware Scrollbars**: Custom scrollbars that adapt to light/dark themes
- ✅ **Add-in Optimized Layouts**: Grid system tweaked for narrow add-in panels (350px width)
- ✅ **Transparency Effects**: All halo effects and transparency work in production
- ✅ **Tested in Fusion 360**: Validated in actual add-in environment

### **Key Compatibility Features**
- **No CSS Color Functions**: Uses hardcoded RGBA values for broad browser support
- **CSS Variables**: Leverages custom properties for theming while maintaining compatibility
- **Fallback Values**: All CSS variables include fallback values
- **Progressive Enhancement**: Works without JavaScript, enhanced with it

### **Performance Optimized**
- **Modular Loading**: Include only the components you need
- **Minimal Bundle Size**: Core system is ~15KB minified
- **No External Dependencies**: Pure HTML/CSS/JS
- **Fast Rendering**: Optimized for embedded browser environments

## 🎯 Theme & Density System

### **Themes**
- `theme-light-gray` - Light theme for general use
- `theme-dark-gray` - Dark theme for professional tools
- `theme-dark-blue` - Dark blue theme for CAD applications

### **Density**
- `density-high` - Compact spacing for CAD/professional tools
- `density-medium` - Standard spacing for general applications

```html
<body class="theme-dark-blue density-high">
    <!-- Your add-in content -->
</body>
```

## 📚 Live Documentation

- **[Component Showcase](adsk-weave-ui-toolkit.html)** - Interactive examples of all components
- **[Icon Library](adsk-weave-ui-icon-library.html)** - Complete icon reference with search

## 🔧 Development Tools

- **`tools/bundle-generator.py`** - Creates optimized CSS bundles for production
- **`demo/js/demo.js`** - Demo-specific functionality (not part of core library)

### Generate Production Bundles
```bash
# Standard bundle (recommended for most add-ins)
python3 tools/bundle-generator.py standard

# See all available bundles
python3 tools/bundle-generator.py list

# Build all bundles at once
python3 tools/bundle-generator.py all
```

## ✨ Features

- ✅ **Production Ready** - Fully tested in Autodesk Chromium environment
- ✅ **Modular Architecture** - Include only what you need
- ✅ **Theme-Aware Scrollbars** - Custom scrollbars that adapt to light/dark themes
- ✅ **Add-in Optimized** - Grid layouts work perfectly in narrow panels (350px)
- ✅ **Modern CSS Compatibility** - No rgb(from var()) - uses hardcoded RGBA for broad support
- ✅ **Responsive Components** - Accordions, input groups, and buttons optimized for add-ins
- ✅ **Theme Support** - Light/dark modes with CSS custom properties
- ✅ **Accessibility** - ARIA labels and semantic markup
- ✅ **Zero Dependencies** - Pure HTML/CSS/JS
- ✅ **Developer Friendly** - Clean API and comprehensive examples

## 🌐 Browser Support

- **Autodesk Chromium** - Fully supported and tested ✅
- **Chrome/Edge** 70+ (optimized for embedded environments)
- **Firefox** 75+  
- **Safari** 12+

**Special Note**: This toolkit is specifically optimized for Autodesk's embedded Chromium environment, ensuring all transparency effects, themes, and components work perfectly in production add-ins.

## 📖 Usage Examples

See `examples/` directory for real-world implementations and `adsk-weave-ui-toolkit.html` for comprehensive component examples with copy-ready code snippets.
```html
<span class="adsk-icon" data-icon="settings"></span>
```

### Icon Button
```html
<button class="adsk-btn adsk-btn--icon" aria-label="Save">
    <span class="adsk-icon" data-icon="save"></span>
</button>
```

### Button with Text
```html
<button class="adsk-btn">
    <span class="adsk-icon" data-icon="save"></span>
    Save Document
</button>
```

### JavaScript API
```javascript
// Create icon button
const btn = WeaveUI.createIconButton('settings', 'Settings', handleClick);

// Create status message  
const status = WeaveUI.createStatusMessage('success', 'Saved successfully');

// Manual icon creation
const icon = WeaveUI.createIcon('edit');
```

## Features

✅ **Weave Design System** - Official Autodesk styling  
✅ **Auto-initialization** - Icons load automatically  
✅ **Theme Support** - Dark/light mode compatible  
✅ **Accessibility** - ARIA labels and semantic markup  
✅ **Lightweight** - Just HTML, CSS, and 3KB of JS  
✅ **Add-in Ready** - Perfect for Autodesk add-in development  

## Browser Support

- Chrome/Edge 80+
- Firefox 75+  
- Safari 13+

That's it! Simple, focused, and ready for add-in development.

2. **Include the essential imports** in your HTML:
   ```html
   <!-- Core System (Required) -->
   <link rel="stylesheet" href="src/base/reset.css">
   <link rel="stylesheet" href="src/base/variables.css">
   <link rel="stylesheet" href="src/base/typography.css">
   
   <!-- Components (include only what you need) -->
   <link rel="stylesheet" href="src/components/buttons.css">
   <link rel="stylesheet" href="src/components/forms.css">
   <link rel="stylesheet" href="src/components/progress.css">
   <!-- <link rel="stylesheet" href="src/components/dropdowns.css"> -->
   <!-- <link rel="stylesheet" href="src/components/panels.css"> -->
   <!-- <link rel="stylesheet" href="src/components/toolbars.css"> -->
   
   <!-- Universal Themes -->
   <link rel="stylesheet" href="src/themes/weave-ui-themes.css">
   
   <!-- Layout Utilities -->
   <link rel="stylesheet" href="src/layouts/weave-ui-layout.css">
   
   <!-- JavaScript Controller (Required) -->
   <script src="src/js/weave-ui-controller.js"></script>
   ```

3. **Set the theme and density** on your body element:
   ```html
   <body class="theme-light-gray density-high">
   ```

### Simple Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <title>My Fusion 360 Add-in</title>
    <!-- Weave UI imports here -->
</head>
<body class="theme-light-gray density-high">
    <div class="my-add-in">
        <h2>Extrude Tool</h2>
        
        <div class="adsk-form-group">
            <label for="distance">Distance:</label>
            <input type="number" id="distance" class="adsk-input" value="10">
        </div>
        
        <div class="adsk-form-group">
            <label class="adsk-checkbox">
                <input type="checkbox" id="symmetric">
                <span class="adsk-checkbox-mark"></span>
                Symmetric
            </label>
        </div>
        
        <div class="adsk-btn-group">
            <button class="adsk-btn adsk-btn--primary">Create</button>
            <button class="adsk-btn adsk-btn--secondary">Cancel</button>
        </div>
    </div>
</body>
</html>
```

## 🎨 Theme System

### Available Themes
- **Light Gray** (`theme-light-gray`) - Default Fusion 360, Inventor light theme
- **Dark Gray** (`theme-dark-gray`) - Dark mode for CAD applications  
- **Dark Blue** (`theme-dark-blue`) - Maya, 3ds Max style dark theme

### Available Densities
- **High** (`density-high`) - Compact spacing for CAD workflows (default)
- **Medium** (`density-medium`) - Balanced spacing for general use

### Programmatic Theme Control

```javascript
// Wait for Weave UI to initialize
window.addEventListener('weave-ui-ready', function(event) {
    // Set theme to match host application
    AutodeskWeaveUI.setTheme('dark-gray');
    AutodeskWeaveUI.setDensity('high');
});

// Get current settings
const currentTheme = AutodeskWeaveUI.getCurrentTheme();
const currentDensity = AutodeskWeaveUI.getCurrentDensity();

// Set both theme and density together
AutodeskWeaveUI.setThemeAndDensity('dark-blue', 'medium');
```

### Host Application Integration

For real add-ins, the host application can send theme updates:

```javascript
// Listen for host app theme changes
window.addEventListener('weave-host-theme-changed', function(event) {
    console.log('Host app changed theme:', event.detail);
    // UI automatically updates - no extra code needed!
});

// Host app sends messages like this:
const hostMessage = {
    type: 'weave-ui-theme-change',
    payload: { theme: 'dark-gray', density: 'high' }
};
window.postMessage(hostMessage, '*');
```

## 🧩 Components

### Buttons
```html
<!-- Primary action -->
<button class="adsk-btn adsk-btn--primary">Create</button>

<!-- Secondary action -->
<button class="adsk-btn adsk-btn--secondary">Cancel</button>

<!-- Destructive action -->
<button class="adsk-btn adsk-btn--danger">Delete</button>

<!-- Icon button -->
<button class="adsk-btn adsk-btn--icon">
    <span class="adsk-icon">+</span>
</button>
```

### Form Controls
```html
<!-- Text input -->
<div class="adsk-form-group">
    <label for="name">Name:</label>
    <input type="text" id="name" class="adsk-input" placeholder="Enter name">
</div>

<!-- Checkbox -->
<label class="adsk-checkbox">
    <input type="checkbox" id="option">
    <span class="adsk-checkbox-mark"></span>
    Enable feature
</label>

<!-- Radio buttons -->
<label class="adsk-radio">
    <input type="radio" name="mode" value="add">
    <span class="adsk-radio-mark"></span>
    Add
</label>
```

### Progress Indicators
```html
<!-- HIG-compliant gem spinner -->
<div class="adsk-spinner-gem"></div>

<!-- Simple circle spinner -->
<div class="adsk-spinner-circle"></div>
```

### Advanced Features
```html
<!-- Parent-child checkboxes with indeterminate state -->
<label class="adsk-checkbox">
    <input type="checkbox" id="parent-all">
    <span class="adsk-checkbox-mark"></span>
    Select All
</label>

<label class="adsk-checkbox">
    <input type="checkbox" data-weave-parent="parent-all">
    <span class="adsk-checkbox-mark"></span>
    Option 1
</label>

<label class="adsk-checkbox">
    <input type="checkbox" data-weave-parent="parent-all">
    <span class="adsk-checkbox-mark"></span>
    Option 2
</label>
```

## 📱 Responsive Design

The toolkit automatically adapts to different screen sizes and host application constraints:

```css
/* Your add-in container */
.my-add-in {
    padding: var(--adsk-spacing-2);
    max-width: 320px; /* Typical add-in panel width */
}

/* Use Autodesk spacing variables */
.my-section {
    margin-bottom: var(--adsk-spacing-3);
}
```

## 🔧 JavaScript API

### Core Functions
```javascript
// Theme management
AutodeskWeaveUI.setTheme('dark-gray');
AutodeskWeaveUI.setDensity('medium');

// Get current settings
const theme = AutodeskWeaveUI.getCurrentTheme();
const density = AutodeskWeaveUI.getCurrentDensity();

// Utility functions
AutodeskWeaveUI.utils.setupParentChildCheckboxes();
AutodeskWeaveUI.utils.addUniversalInteractivity();
```

### Event System
```javascript
// Listen for system events
window.addEventListener('weave-ui-ready', function(event) {
    console.log('Weave UI initialized:', event.detail);
});

// Theme changes (user or API initiated)
window.addEventListener('weave-theme-changed', function(event) {
    console.log('Theme changed to:', event.detail.theme);
    console.log('Source:', event.detail.source); // 'user-ui', 'api', or 'host-app'
});

// Host app theme changes
window.addEventListener('weave-host-theme-changed', function(event) {
    console.log('Host app changed theme:', event.detail);
});

// Density changes
window.addEventListener('weave-density-changed', function(event) {
    console.log('Density changed to:', event.detail.density);
});

// Component-specific events
window.addEventListener('weave-checkbox-group-changed', function(event) {
    console.log('Checkbox group state:', event.detail);
});
```

### Host App Integration API
```javascript
// Enable/disable host app message listening
AutodeskWeaveUI.enableHostAppIntegration();
AutodeskWeaveUI.disableHostAppIntegration();

// Simulate host app messages (for testing)
AutodeskWeaveUI.simulateHostAppMessage('dark-gray', 'high');

// Combined theme and density setting
AutodeskWeaveUI.setThemeAndDensity('dark-blue', 'medium');
```

## �️ File Structure

```
your-add-in/
├── src/
│   ├── base/
│   │   ├── reset.css              # CSS reset
│   │   ├── variables.css          # Color and spacing variables
│   │   └── typography.css         # Typography system
│   ├── components/
│   │   ├── buttons.css            # Button components
│   │   ├── forms.css              # Form controls
│   │   ├── progress.css           # Progress indicators
│   │   ├── dropdowns.css          # Dropdown components
│   │   ├── panels.css             # Panel layouts
│   │   └── toolbars.css           # Toolbar components
│   ├── themes/
│   │   └── weave-ui-themes.css    # Universal theme system
│   ├── layouts/
│   │   └── weave-ui-layout.css    # Layout utilities
│   └── js/
│       └── weave-ui-controller.js # JavaScript controller
├── examples/
│   └── add-in-template.html       # Boilerplate template
└── demo/
    └── index.html                 # Component showcase
```

## � Best Practices

### 1. **Import Only What You Need**
Don't include all component CSS files. Only import the components your add-in actually uses:

```html
<!-- ✅ Good: Only import necessary components -->
<link rel="stylesheet" href="src/components/buttons.css">
<link rel="stylesheet" href="src/components/forms.css">

<!-- ❌ Avoid: Importing unused components -->
<link rel="stylesheet" href="src/components/toolbars.css">
```

### 2. **Use Semantic Class Names**
Combine Autodesk classes with your own semantic naming:

```html
<!-- ✅ Good: Clear semantic naming -->
<div class="extrude-settings">
    <input type="number" class="adsk-input distance-input" id="extrude-distance">
</div>

<!-- ❌ Avoid: Generic naming -->
<div class="container">
    <input type="number" class="adsk-input" id="input1">
</div>
```

### 3. **Respect Host App Themes**
Always detect and adapt to the host application's theme:

```javascript
// ✅ Good: Adapt to host app
function initializeAddin() {
    const hostTheme = detectHostAppTheme(); // Your detection logic
    AutodeskWeaveUI.setTheme(hostTheme);
}

// ❌ Avoid: Hardcoded themes
AutodeskWeaveUI.setTheme('light-gray'); // Unless you're sure
```

### 4. **Progressive Enhancement**
Ensure your add-in works even if JavaScript fails:

```html
<!-- ✅ Good: Works without JavaScript -->
<form class="adsk-form" action="/process" method="post">
    <button type="submit" class="adsk-btn adsk-btn--primary">
        Process
    </button>
</form>
```

## 🔍 Troubleshooting

### Common Issues

**Theme not applying correctly:**
- Ensure the theme class is on the `<body>` element
- Check that `weave-ui-themes.css` is loaded after component CSS

**Progress indicators not animating:**
- Verify that `progress.css` is included
- Check browser support for CSS animations

**JavaScript API not available:**
- Ensure `weave-ui-controller.js` is loaded
- Wait for the `weave-ui-ready` event before calling API functions

### Browser Support

- **Modern browsers**: Chrome 60+, Firefox 55+, Safari 12+, Edge 79+
- **CSS Features**: Custom properties, CSS Grid, Flexbox
- **JavaScript**: ES6+ features


## 🤝 Contributing

This toolkit is designed to be extended and customized for specific Autodesk applications. When adding new components:

1. Follow the existing naming conventions (`adsk-*`)
2. Use CSS custom properties for theming
3. Ensure accessibility compliance
4. Test across all supported themes and densities

## � License

Created for Autodesk add-in developers. Follows Autodesk Human Interface Guidelines (HIG).

---

**Ready to build authentic Autodesk add-ins?** Start with the `add-in-template.html` and customize it for your specific use case!
