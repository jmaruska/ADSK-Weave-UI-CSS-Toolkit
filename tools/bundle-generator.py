#!/usr/bin/env python3
"""
Autodesk Weave UI Bundle Generator
Generates optimized CSS bundles for production add-ins

Usage:
  python3 tools/bundle-generator.py standard    # From project root
  cd tools && python3 bundle-generator.py all   # From tools directory
"""

import os
import re
from pathlib import Path

class WeaveUIBuilder:
    def __init__(self, src_path=None):
        # Auto-detect if running from tools/ directory or project root
        if src_path is None:
            current_dir = Path.cwd()
            if current_dir.name == "tools":
                # Running from tools directory
                self.src_path = current_dir.parent / "src"
                self.project_root = current_dir.parent
            else:
                # Running from project root
                self.src_path = current_dir / "src"
                self.project_root = current_dir
        else:
            self.src_path = Path(src_path)
            self.project_root = self.src_path.parent
        self.build_configs = {
            "minimal": {
                "name": "Minimal Add-in Bundle",
                "description": "Basic forms, buttons, and panels for simple add-ins",
                "files": [
                    "base/reset.css",
                    "base/variables.css", 
                    "themes/weave-ui-themes.css",
                    "base/fonts.css",
                    "base/typography.css",
                    "layouts/grid.css",
                    "layouts/spacing.css",
                    "components/buttons.css",
                    "components/forms.css",
                    "components/panels.css",
                    "components/scrollbars.css"
                ]
            },
            "standard": {
                "name": "Standard Add-in Bundle",
                "description": "Most common components for typical add-ins",
                "files": [
                    "base/reset.css",
                    "base/variables.css",
                    "themes/weave-ui-themes.css", 
                    "base/fonts.css",
                    "base/typography.css",
                    "layouts/grid.css",
                    "layouts/spacing.css",
                    "layouts/weave-ui-layout.css",
                    "components/buttons.css",
                    "components/forms.css", 
                    "components/panels.css",
                    "components/accordions.css",
                    "components/scrollbars.css",
                    "components/dropdowns.css",
                    "components/progress.css"
                ]
            },
            "complete": {
                "name": "Complete Toolkit Bundle",
                "description": "All components for full-featured applications",
                "files": [
                    "base/reset.css",
                    "base/variables.css",
                    "themes/weave-ui-themes.css",
                    "base/fonts.css", 
                    "base/typography.css",
                    "layouts/grid.css",
                    "layouts/spacing.css",
                    "layouts/weave-ui-layout.css",
                    "layouts/palettes.css",
                    "components/buttons.css",
                    "components/forms.css",
                    "components/panels.css", 
                    "components/accordions.css",
                    "components/dropdowns.css",
                    "components/tabs.css",
                    "components/progress.css",
                    "components/toolbars.css",
                    "components/scrollbars.css"
                ]
            },
            "icons-basic": {
                "name": "Basic Icon Bundle",
                "description": "Essential responsive icons only",
                "files": [
                    "components/icons-ui-base.css",
                    "components/icons-responsive.css"
                ]
            },
            "icons-complete": {
                "name": "Complete Icon Bundle", 
                "description": "All icons including UI widgets",
                "files": [
                    "components/icons-ui-base.css",
                    "components/icons-responsive.css",
                    "components/icons-ui-widgets.css"
                ]
            }
        }
    
    def minify_css(self, css_content):
        """Basic CSS minification"""
        # Remove comments
        css_content = re.sub(r'/\*.*?\*/', '', css_content, flags=re.DOTALL)
        # Remove extra whitespace
        css_content = re.sub(r'\s+', ' ', css_content)
        # Remove whitespace around specific characters
        css_content = re.sub(r'\s*([{}:;,>+~])\s*', r'\1', css_content)
        # Remove trailing semicolons before }
        css_content = re.sub(r';\s*}', '}', css_content)
        return css_content.strip()
    
    def read_css_file(self, file_path):
        """Read and return CSS file content"""
        full_path = self.src_path / file_path
        if full_path.exists():
            with open(full_path, 'r', encoding='utf-8') as f:
                return f.read()
        else:
            print(f"Warning: {file_path} not found")
            return ""
    
    def build_bundle(self, config_name, minify=True, output_dir=None):
        """Build a CSS bundle from configuration"""
        if config_name not in self.build_configs:
            raise ValueError(f"Unknown config: {config_name}")
        
        config = self.build_configs[config_name]
        
        # Default output directory relative to project root
        if output_dir is None:
            output_dir = self.project_root / "dist"
        else:
            output_dir = Path(output_dir)
            
        output_dir.mkdir(exist_ok=True)
        
        # Combine all CSS files
        combined_css = f"/* {config['name']} */\n"
        combined_css += f"/* {config['description']} */\n"
        combined_css += f"/* Generated by Weave UI Build Tool */\n\n"
        
        for file_path in config['files']:
            css_content = self.read_css_file(file_path)
            if css_content:
                combined_css += f"\n/* === {file_path} === */\n"
                combined_css += css_content + "\n"
        
        # Generate filenames
        suffix = ".min" if minify else ""
        output_file = output_dir / f"weave-ui-{config_name}{suffix}.css"
        
        # Apply minification if requested
        if minify:
            combined_css = self.minify_css(combined_css)
        
        # Write output file
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(combined_css)
        
        file_size = output_file.stat().st_size
        print(f"✅ Built {output_file} ({file_size:,} bytes)")
        return output_file
    
    def build_custom(self, component_list, output_name="custom", minify=True, output_dir=None):
        """Build a custom bundle from component list"""
        # Always include core files
        core_files = [
            "base/reset.css",
            "base/variables.css", 
            "themes/weave-ui-themes.css",
            "base/fonts.css",
            "base/typography.css",
            "layouts/grid.css",
            "layouts/spacing.css"
        ]
        
        all_files = core_files + component_list
        
        # Default output directory relative to project root
        if output_dir is None:
            output_dir = self.project_root / "dist"
        else:
            output_dir = Path(output_dir)
            
        output_dir.mkdir(exist_ok=True)
        
        # Combine CSS
        combined_css = f"/* Custom Weave UI Bundle: {output_name} */\n"
        combined_css += f"/* Generated by Weave UI Build Tool */\n\n"
        
        for file_path in all_files:
            css_content = self.read_css_file(file_path)
            if css_content:
                combined_css += f"\n/* === {file_path} === */\n"
                combined_css += css_content + "\n"
        
        # Generate filename
        suffix = ".min" if minify else ""
        output_file = output_dir / f"weave-ui-{output_name}{suffix}.css"
        
        # Apply minification if requested
        if minify:
            combined_css = self.minify_css(combined_css)
        
        # Write output file
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(combined_css)
        
        file_size = output_file.stat().st_size
        print(f"✅ Built {output_file} ({file_size:,} bytes)")
        return output_file
    
    def list_configs(self):
        """List all available build configurations"""
        print("📦 Available Build Configurations:\n")
        for name, config in self.build_configs.items():
            print(f"**{name}** - {config['name']}")
            print(f"   {config['description']}")
            print(f"   Components: {len(config['files'])}")
            print()

def main():
    """CLI interface for the bundle generator"""
    import sys
    
    builder = WeaveUIBuilder()
    
    if len(sys.argv) < 2:
        print("🛠️  Autodesk Weave UI Bundle Generator")
        print("Usage:")
        print("  python3 tools/bundle-generator.py list         - List available configs")
        print("  python3 tools/bundle-generator.py minimal     - Build minimal bundle")
        print("  python3 tools/bundle-generator.py standard    - Build standard bundle")
        print("  python3 tools/bundle-generator.py complete    - Build complete bundle")
        print("  python3 tools/bundle-generator.py all         - Build all bundles")
        print("")
        print("Output: Bundles are created in dist/ directory")
        return
    
    command = sys.argv[1]
    
    if command == "list":
        builder.list_configs()
    elif command == "all":
        for config_name in builder.build_configs.keys():
            builder.build_bundle(config_name, minify=True)
            builder.build_bundle(config_name, minify=False)
    elif command in builder.build_configs:
        builder.build_bundle(command, minify=True)
        builder.build_bundle(command, minify=False)
    else:
        print(f"Unknown command: {command}")

if __name__ == "__main__":
    main()
