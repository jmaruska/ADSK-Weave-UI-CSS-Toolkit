#!/usr/bin/env python3
"""Build production add-in bundle"""

import sys
import os
import importlib.util
from pathlib import Path

# Load the bundle generator module directly
tools_dir = Path(__file__).parent / 'tools'
bundle_gen_path = tools_dir / 'bundle-generator.py'

spec = importlib.util.spec_from_file_location("bundle_generator", bundle_gen_path)
bundle_generator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bundle_generator)

def main():
    builder = bundle_generator.WeaveUIBuilder()
    
    # Production add-in components
    components = [
        'layouts/weave-ui-layout.css',
        'components/accordions.css',
        'components/scrollbars.css',
        'components/icons-ui-base.css',
        'components/icons-ui-widgets.css'
    ]
    
    # Build both minified and unminified versions
    builder.build_custom(components, 'production-addin', minify=True)
    builder.build_custom(components, 'production-addin', minify=False)
    print('✅ Production add-in bundles created')

if __name__ == "__main__":
    main()
