#!/bin/bash

# Quick cleanup script for when VS Code restores deprecated files to root
# Run this if files get moved back to root directory

echo "🧹 Cleaning up ADSK-CSS directory structure..."

# List of files that should be in deprecated/ folder
FILES_TO_MOVE=(
    "AI_ASSISTANT_REFERENCE.md"
    "API_REFERENCE.md"
    "CLEANUP-SUMMARY.md"
    "GETTING_STARTED.md"
    "ICON-LIBRARY-README.md"
    "ICON-SYSTEM-ARCHITECTURE.md"
    "PROJECT-SUMMARY.md"
    "build-tool.py"
    "build_icons.py"
    "complete-icon-library.html"
    "complete-icon-system-clean.html"
    "complete-icon-system.html"
    "focus-test.html"
    "icon-data-demo.html"
    "icon-settings-test.html"
    "icon-system-tests.html"
    "svg-to-css-converter.py"
    "ui-icons-converter.py"
    "weave-ui-demo-clean.html"
    "weave-ui-demo.html"
)

# Count files that need moving
MOVED_COUNT=0

# Move each file if it exists in root
for file in "${FILES_TO_MOVE[@]}"; do
    if [ -f "$file" ]; then
        echo "📁 Moving $file to deprecated/"
        mv "$file" deprecated/
        ((MOVED_COUNT++))
    fi
done

# Remove any .DS_Store files
find . -name ".DS_Store" -delete

if [ $MOVED_COUNT -eq 0 ]; then
    echo "✅ Directory structure is already clean!"
else
    echo "✅ Moved $MOVED_COUNT files to deprecated/ folder"
    echo "🧹 Directory structure restored!"
fi

# Test that bundle generator still works
echo "🧪 Testing bundle generator..."
python3 tools/bundle-generator.py list > /dev/null

if [ $? -eq 0 ]; then
    echo "✅ Bundle generator working correctly"
else
    echo "❌ Bundle generator test failed"
fi

echo "🎉 Cleanup complete!"
