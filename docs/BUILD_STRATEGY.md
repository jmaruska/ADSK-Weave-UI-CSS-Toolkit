# Build Strategy & Best Practices

## 🎯 **Modular vs. Bundled: The Complete Guide**

### **Development Approach**
- ✅ **Use Modular CSS during development** for easier debugging and iteration
- ✅ **Switch to bundled CSS for production** for performance and simplicity

### **Bundle Options**

#### **1. Minimal Bundle (26KB minified)**
Perfect for simple add-ins with basic UI needs:
```bash
python3 tools/bundle-generator.py minimal
```
**Includes:** Buttons, forms, basic panels
**Use for:** Settings dialogs, simple tools, basic data entry

#### **2. Standard Bundle (109KB minified)**  
Ideal for most add-ins (like Renamer):
```bash
python3 tools/bundle-generator.py standard
```
**Includes:** All form controls, accordions, dropdowns, progress indicators
**Use for:** Complex add-ins, multi-step workflows, data management tools

#### **3. Complete Bundle (180KB+ minified)**
For full-featured applications:
```bash
python3 tools/bundle-generator.py complete
```
**Includes:** Everything including tabs, toolbars, advanced layouts
**Use for:** Complex applications, admin interfaces, design tools

### **Icon Strategy**

Icons add significant size, so choose carefully:

#### **Basic Icons (45KB)**
```bash
python3 tools/bundle-generator.py icons-basic
```
Essential responsive icons only (163 icons)

#### **Complete Icons (85KB)**
```bash
python3 tools/bundle-generator.py icons-complete  
```
All icons including UI widgets (196 total icons)

## 🚀 **Production Recommendations**

### **For Autodesk Add-ins (Recommended)**

```html
<!DOCTYPE html>
<html>
<head>
    <!-- Single CSS bundle -->
    <link rel="stylesheet" href="dist/weave-ui-standard.min.css">
    
    <!-- Icons if needed -->
    <link rel="stylesheet" href="dist/weave-ui-icons-basic.min.css">
    
    <!-- JavaScript controller -->
    <script src="src/js/weave-ui-controller.js"></script>
</head>
<body class="theme-dark-blue density-high">
    <!-- Your add-in content -->
</body>
</html>
```

**Benefits:**
- ⚡ **Single HTTP request** vs. 10+ modular files
- 🗜️ **Smaller total size** due to minification and deduplication
- 📦 **Easier deployment** - just include 2-3 files
- 🔧 **Better caching** - bundle rarely changes

### **For Development (Alternative)**

```html
<!DOCTYPE html>
<html>
<head>
    <!-- Modular CSS for easier debugging -->
    <link rel="stylesheet" href="src/base/reset.css">
    <link rel="stylesheet" href="src/base/variables.css">
    <link rel="stylesheet" href="src/themes/weave-ui-themes.css">
    <!-- ... other modules as needed -->
</head>
```

**Benefits:**
- 🐛 **Easier debugging** - isolated component styles
- 🔄 **Faster iteration** - modify single component files
- 📊 **Better dev tools** - see which component CSS applies

## 🛠️ **Custom Bundle Builder**

For specific needs, create custom bundles:

```python
from tools.bundle_generator import WeaveUIBuilder

builder = WeaveUIBuilder()

# Custom bundle for your specific add-in
custom_components = [
    "components/buttons.css",
    "components/forms.css", 
    "components/accordions.css",
    "components/progress.css"
]

builder.build_custom(custom_components, "renamer-addin")
```

## 📏 **Size Comparison**

| Bundle Type | Minified Size | Components | Best For |
|-------------|---------------|------------|----------|
| Minimal     | 26KB         | 5 core     | Simple dialogs |
| Standard    | 109KB        | 10 common  | Most add-ins |
| Complete    | 180KB        | All 15     | Full apps |
| Icons Basic | 45KB         | 163 icons  | Essential icons |
| Icons Full  | 85KB         | 196 icons  | Complete set |

## 🎨 **Theme Selection**

Choose the right theme for your add-in context:

```html
<!-- For CAD applications (Fusion, Inventor) -->
<body class="theme-dark-blue density-high">

<!-- For general Autodesk tools -->  
<body class="theme-dark-gray density-medium">

<!-- For web applications -->
<body class="theme-light-gray density-medium">
```

## 🔄 **Migration Strategy**

### **Step 1: Start Modular (Development)**
Begin with individual CSS files for easier development and testing.

### **Step 2: Identify Needs** 
Determine which components your add-in actually uses.

### **Step 3: Build Custom Bundle**
Generate a custom bundle with only needed components.

### **Step 4: Switch to Production**
Replace modular imports with single bundle for deployment.

### **Step 5: Optimize Further**
Remove unused CSS and icons for final size optimization.

## ✅ **Renamer Add-in Recommendation**

Based on the Renamer functionality, the **Standard Bundle** is perfect:

```html
<!-- Production ready -->
<link rel="stylesheet" href="../dist/weave-ui-standard.min.css">
<script src="../src/js/weave-ui-controller.js"></script>
```

**Why Standard Bundle:**
- ✅ Has all form controls (inputs, checkboxes, radios)
- ✅ Includes accordions for collapsible sections
- ✅ Has progress bars for operation feedback  
- ✅ Includes dropdowns if needed later
- ✅ Only 109KB (reasonable for add-in)
- ✅ No unnecessary components like tabs or toolbars

This gives you professional Autodesk styling with optimal performance!
