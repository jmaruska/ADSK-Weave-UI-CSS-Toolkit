/* =================================================================== */
/* AUTODESK WEAVE UI - DEMO FUNCTIONALITY */
/* =================================================================== */
/* 
This file contains demo-specific functionality that showcases the toolkit.
It's NOT part of the core toolkit - just for demonstration purposes.
*/

// =================================================================== 
// DEMO CHECKBOX FUNCTIONALITY
// ===================================================================

/**
 * Adds indeterminate checkbox functionality for demo purposes
 */
function initDemoCheckboxes() {
    // Simple cycling checkbox (for demo purposes)
    const demoCheckbox = document.querySelector('[data-demo="indeterminate"]');
    if (demoCheckbox) {
        let state = 0; // 0 = unchecked, 1 = checked, 2 = indeterminate
        
        demoCheckbox.addEventListener('click', function(e) {
            e.preventDefault();
            
            state = (state + 1) % 3;
            
            switch(state) {
                case 0:
                    this.checked = false;
                    this.indeterminate = false;
                    break;
                case 1:
                    this.checked = true;
                    this.indeterminate = false;
                    break;
                case 2:
                    this.checked = false;
                    this.indeterminate = true;
                    break;
            }
        });
    }
    
    // Parent-child checkbox relationship (realistic indeterminate behavior)
    const parentCheckbox = document.getElementById('parent-checkbox');
    const childCheckboxes = document.querySelectorAll('.child-checkbox[data-parent="parent-checkbox"]');
    
    if (parentCheckbox && childCheckboxes.length > 0) {
        // Function to update parent state based on children
        function updateParentState() {
            const checkedChildren = Array.from(childCheckboxes).filter(cb => cb.checked);
            
            if (checkedChildren.length === 0) {
                parentCheckbox.checked = false;
                parentCheckbox.indeterminate = false;
            } else if (checkedChildren.length === childCheckboxes.length) {
                parentCheckbox.checked = true;
                parentCheckbox.indeterminate = false;
            } else {
                parentCheckbox.checked = false;
                parentCheckbox.indeterminate = true;
            }
        }
        
        // Parent checkbox controls all children
        parentCheckbox.addEventListener('click', function() {
            const shouldCheck = this.checked;
            childCheckboxes.forEach(child => {
                child.checked = shouldCheck;
            });
            this.indeterminate = false;
        });
        
        // Children update parent state
        childCheckboxes.forEach(child => {
            child.addEventListener('change', updateParentState);
        });
        
        // Initialize parent state
        updateParentState();
    }
}

// ===================================================================
// TAB FUNCTIONALITY
// ===================================================================

/**
 * Adds tab switching functionality for demo purposes
 */
function initTabs() {
    const tabButtons = document.querySelectorAll('.adsk-tab[role="tab"]');
    const tabContents = document.querySelectorAll('.adsk-tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Update button states using aria-selected
            tabButtons.forEach(btn => {
                btn.setAttribute('aria-selected', 'false');
            });
            this.setAttribute('aria-selected', 'true');
            
            // Update content visibility
            tabContents.forEach(content => {
                if (content.id === targetTab) {
                    content.style.display = 'block';
                } else {
                    content.style.display = 'none';
                }
            });
        });
    });
}

// ===================================================================
// DEMO EVENT LISTENERS
// ===================================================================

/**
 * Sync theme changes with spinner iframe
 */
function syncIframeTheme() {
    const iframe = document.querySelector('iframe[src="src/components/progress-ring-iframe.html"]');
    if (iframe) {
        // Listen for theme changes and notify iframe
        function notifyIframe() {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light-gray';
            const currentDensity = document.documentElement.getAttribute('data-density') || 'high';
            
            try {
                iframe.contentWindow?.postMessage({
                    type: 'theme-update',
                    theme: currentTheme,
                    density: currentDensity
                }, '*');
            } catch (e) {
                // Silently handle cross-origin errors
            }
        }
        
        // Set up observer for theme/density changes
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && 
                    (mutation.attributeName === 'data-theme' || mutation.attributeName === 'data-density')) {
                    notifyIframe();
                }
            });
        });
        
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme', 'data-density']
        });
        
        // Initial sync when iframe loads
        iframe.addEventListener('load', notifyIframe);
    }
}

/**
 * Set up demo-specific event listeners and functionality
 */
function initDemoFunctionality() {
    // Example: How add-in developers can listen for theme changes
    window.addEventListener('weave-theme-changed', function(event) {
        console.log('Theme changed to:', event.detail.theme, 'Source:', event.detail.source);
        updateStatus();
        
        // Example: Add-in could sync with host app here
        if (event.detail.source === 'user-ui') {
            console.log('User manually changed theme - could notify host app');
        }
    });
    
    // Example: How add-in developers can listen for density changes
    window.addEventListener('weave-density-changed', function(event) {
        console.log('Density changed to:', event.detail.density, 'Source:', event.detail.source);
        updateStatus();
    });
    
    // Example: How host app would programmatically change themes
    // (This demonstrates the API that host apps would use)
    window.addEventListener('weave-ui-ready', function(event) {
        console.log('Weave UI ready:', event.detail);
        updateStatus(); // Initialize status display
        
        // Example: Host app could call this when its theme changes
        // AutodeskWeaveUI.setTheme('dark-gray');
        // AutodeskWeaveUI.setDensity('medium');
    });
    
    // Example: Listen for all Weave UI events to understand the system
    ['weave-ui-ready', 'weave-theme-changed', 'weave-density-changed', 'weave-host-theme-changed'].forEach(eventType => {
        window.addEventListener(eventType, function(event) {
            console.log(`🎨 ${eventType}:`, event.detail);
        });
    });
}

// ===================================================================
// DEMO STATUS DISPLAY
// ===================================================================

/**
 * Update the demo status display
 */
function updateStatus() {
    const themeNames = {
        'light-gray': 'Light Gray',
        'dark-gray': 'Dark Gray',
        'dark-blue': 'Dark Blue'
    };
    
    const densityNames = {
        'high': 'High (CAD)',
        'medium': 'Medium'
    };
    
    const currentTheme = AutodeskWeaveUI.getCurrentTheme();
    const currentDensity = AutodeskWeaveUI.getCurrentDensity();
    
    const statusElement = document.getElementById('current-status');
    if (statusElement) {
        statusElement.textContent = `Theme: ${themeNames[currentTheme]} | Density: ${densityNames[currentDensity]}`;
    }
}

// ===================================================================
// SELECTABLE LIST FUNCTIONALITY
// ===================================================================

/**
 * Initialize selectable list interactions
 */
function initSelectableLists() {
    const selectableLists = document.querySelectorAll('.adsk-list--selectable');
    
    selectableLists.forEach(list => {
        const items = list.querySelectorAll('.adsk-list-item');
        
        items.forEach(item => {
            item.addEventListener('click', function() {
                // Toggle selection
                if (this.classList.contains('adsk-list-item--selected')) {
                    this.classList.remove('adsk-list-item--selected');
                } else {
                    // For single-select behavior, uncomment these lines:
                    // items.forEach(i => i.classList.remove('adsk-list-item--selected'));
                    this.classList.add('adsk-list-item--selected');
                }
            });
        });
    });
}

// ===================================================================
// INTERACTIVE LIST FUNCTIONALITY
// ===================================================================

/**
 * Initialize interactive list hover effects
 */
function initInteractiveLists() {
    const interactiveItems = document.querySelectorAll('.adsk-list-item--interactive');
    
    interactiveItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove selection from siblings
            const siblings = this.parentElement.querySelectorAll('.adsk-list-item--interactive');
            siblings.forEach(sibling => sibling.classList.remove('adsk-list-item--selected'));
            
            // Add selection to clicked item
            this.classList.add('adsk-list-item--selected');
        });
    });
}

// ===================================================================
// DEMO INITIALIZATION
// ===================================================================

/**
 * Copy code functionality for component showcase
 */
function copyCode(button) {
    const panel = button.closest('.adsk-panel');
    const codeBlock = panel.querySelector('.code-block');
    const text = codeBlock.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.innerHTML;
        button.innerHTML = '<span class="adsk-icon icon-checkmark"></span> Copied!';
        button.classList.add('copy-success');
        setTimeout(() => {
            button.innerHTML = originalText;
            button.classList.remove('copy-success');
        }, 1500);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

/**
 * Progress bar animation demo for interactive section
 */
function animateProgress() {
    const progressBar = document.getElementById('animated-progress');
    const progressText = document.getElementById('progress-text');
    let progress = 0;
    
    const interval = setInterval(() => {
        progress += 2;
        progressBar.style.width = progress + '%';
        progressText.textContent = progress + '% complete';
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                progress = 0;
                progressBar.style.width = '0%';
                progressText.textContent = '0% complete';
            }, 1500);
        }
    }, 80);
}

// Make functions globally available for HTML onclick handlers
window.copyCode = copyCode;
window.animateProgress = animateProgress;

/**
 * Initialize all demo functionality when the DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    // Wait a bit for the Weave UI to initialize
    setTimeout(() => {
        initDemoCheckboxes();
        initTabs();
        initDemoFunctionality();
        syncIframeTheme();
        initNumericSpinners();
        initSelectableLists();
        initInteractiveLists();
        startProgressAnimations();
        console.log('🎬 Demo functionality initialized');
    }, 100);
});

// ===================================================================
// PROGRESS BAR ANIMATIONS
// ===================================================================

/**
 * Start progress bar demonstrations
 */
function startProgressAnimations() {
    const determinateBar = document.getElementById('determinate-progress');
    
    if (determinateBar) {
        // Animate determinate progress bar from 0-100% over 10 seconds
        function animateDeterminateProgress() {
            const duration = 10000; // 10 seconds
            const startTime = Date.now();
            let animationId;
            
            function updateProgress() {
                const elapsed = Date.now() - startTime;
                const progress = Math.min((elapsed / duration) * 100, 100);
                
                determinateBar.style.width = progress + '%';
                
                if (progress < 100) {
                    animationId = requestAnimationFrame(updateProgress);
                } else {
                    // Stop the animation and hold at 100%
                    cancelAnimationFrame(animationId);
                    
                    // Hold at 100% for 2 seconds, then instantly reset and restart
                    setTimeout(() => {
                        determinateBar.style.width = '0%'; // Instant reset (no transition)
                        setTimeout(animateDeterminateProgress, 100); // Restart after brief pause
                    }, 2000); // Hold at 100% for 2 seconds
                }
            }
            
            updateProgress();
        }
        
        // Start the animation
        animateDeterminateProgress();
    }
    
    // Set up indeterminate progress bars with constant pixel rate
    const indeterminateBars = document.querySelectorAll('.adsk-progress-bar--indeterminate');
    indeterminateBars.forEach(bar => {
        // Calculate animation duration for constant 100px/second rate
        function updateAnimationDuration() {
            const width = bar.offsetWidth;
            const pixelRate = 100; // pixels per second
            const duration = width / pixelRate; // seconds
            
            // Set CSS custom property for the animation duration
            bar.style.setProperty('--sweep-duration', duration + 's');
        }
        
        // Set initial duration
        setTimeout(updateAnimationDuration, 10); // Small delay to ensure layout is complete
        
        // Update on resize
        const resizeObserver = new ResizeObserver(entries => {
            updateAnimationDuration();
        });
        resizeObserver.observe(bar);
    });
}

// ===================================================================
// NUMERIC SPINNER FUNCTIONALITY
// ===================================================================

/**
 * Initialize numeric input spinners
 */
function initNumericSpinners() {
    const spinnerContainers = document.querySelectorAll('.adsk-input-box--numeric');
    
    spinnerContainers.forEach(container => {
        const input = container.querySelector('.adsk-input-field');
        const upButton = container.querySelector('.adsk-input-spinner--up');
        const downButton = container.querySelector('.adsk-input-spinner--down');
        
        if (input && upButton && downButton) {
            const step = parseFloat(input.step) || 1;
            
            upButton.addEventListener('click', function() {
                const currentValue = parseFloat(input.value) || 0;
                input.value = (currentValue + step).toFixed(step < 1 ? 1 : 0);
                input.dispatchEvent(new Event('input', { bubbles: true }));
            });
            
            downButton.addEventListener('click', function() {
                const currentValue = parseFloat(input.value) || 0;
                input.value = (currentValue - step).toFixed(step < 1 ? 1 : 0);
                input.dispatchEvent(new Event('input', { bubbles: true }));
            });
        }
    });
}

// ===================================================================
// DEMO UTILITIES
// ===================================================================

/**
 * Demo utility functions that showcase the toolkit capabilities
 */
window.Demo = {
    /**
     * Programmatically cycle through all themes (for testing)
     */
    cycleThemes: function() {
        const themes = ['light-gray', 'dark-gray', 'dark-blue'];
        const current = AutodeskWeaveUI.getCurrentTheme();
        const currentIndex = themes.indexOf(current);
        const nextIndex = (currentIndex + 1) % themes.length;
        AutodeskWeaveUI.setTheme(themes[nextIndex]);
        console.log(`🎨 Cycled to theme: ${themes[nextIndex]}`);
    },
    
    /**
     * Programmatically toggle density (for testing)
     */
    toggleDensity: function() {
        const current = AutodeskWeaveUI.getCurrentDensity();
        const newDensity = current === 'high' ? 'medium' : 'high';
        AutodeskWeaveUI.setDensity(newDensity);
        console.log(`📏 Toggled to density: ${newDensity}`);
    },
    
    /**
     * Show all available demo functions
     */
    help: function() {
        console.log('🎬 Demo Functions Available:');
        console.log('Demo.cycleThemes() - Cycle through all themes');
        console.log('Demo.toggleDensity() - Toggle between high/medium density');
        console.log('Demo.expandAllAccordions() - Expand all accordion items');
        console.log('Demo.collapseAllAccordions() - Collapse all accordion items');
        console.log('Demo.help() - Show this help');
    },
    
    /**
     * Expand all accordion items (for testing)
     */
    expandAllAccordions: function() {
        const headers = document.querySelectorAll('.adsk-accordion-header');
        headers.forEach(header => {
            const item = header.closest('.adsk-accordion-item');
            if (!item.classList.contains('adsk-accordion-item--expanded')) {
                header.click();
            }
        });
        console.log('📂 Expanded all accordions');
    },
    
    /**
     * Collapse all accordion items (for testing)
     */
    collapseAllAccordions: function() {
        const headers = document.querySelectorAll('.adsk-accordion-header');
        headers.forEach(header => {
            const item = header.closest('.adsk-accordion-item');
            if (item.classList.contains('adsk-accordion-item--expanded')) {
                header.click();
            }
        });
        console.log('📁 Collapsed all accordions');
    }
};

// =================================================================== 
// TAB FUNCTIONALITY FOR SHOWCASE
// ===================================================================

/**
 * Initialize tab functionality for the component showcase
 */
function initShowcaseTabs() {
    const tabButtons = document.querySelectorAll('.adsk-tab[data-tab]');
    const tabPanels = document.querySelectorAll('.adsk-tab-panel[data-panel]');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetPanel = button.getAttribute('data-tab');
            
            // Update button states
            tabButtons.forEach(btn => btn.setAttribute('aria-selected', 'false'));
            button.setAttribute('aria-selected', 'true');
            
            // Update panel visibility
            tabPanels.forEach(panel => {
                if (panel.getAttribute('data-panel') === targetPanel) {
                    panel.style.display = 'block';
                } else {
                    panel.style.display = 'none';
                }
            });
        });
    });
}

// Initialize tabs when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShowcaseTabs);
} else {
    initShowcaseTabs();
}

// Show help on load
console.log('🎬 Demo loaded! Type Demo.help() for available functions.');

// =================================================================== 
// EMAIL VALIDATION FUNCTIONALITY
// ===================================================================

/**
 * Adds real-time email validation to the email input field
 */
function initEmailValidation() {
    const emailInput = document.getElementById('email-input');
    const emailInputBox = document.getElementById('email-input-box');
    const emailError = document.getElementById('email-error');
    const emailSuccess = document.getElementById('email-success');
    
    if (!emailInput || !emailInputBox || !emailError || !emailSuccess) {
        return; // Elements not found, skip initialization
    }
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    function validateEmail() {
        const email = emailInput.value.trim();
        
        // Reset states
        emailInputBox.classList.remove('adsk-input-box--error', 'adsk-input-box--success');
        emailError.style.display = 'none';
        emailSuccess.style.display = 'none';
        
        if (email === '') {
            // Empty state - no validation styling
            return;
        }
        
        if (emailRegex.test(email)) {
            // Valid email
            emailInputBox.classList.add('adsk-input-box--success');
            emailSuccess.style.display = 'block';
        } else {
            // Invalid email
            emailInputBox.classList.add('adsk-input-box--error');
            emailError.style.display = 'block';
        }
    }
    
    // Validate on input and blur events
    emailInput.addEventListener('input', validateEmail);
    emailInput.addEventListener('blur', validateEmail);
}

// Initialize email validation when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEmailValidation);
} else {
    initEmailValidation();
}

// ===================================================================
// TAB NAVIGATION FUNCTIONALITY
// ===================================================================

/**
 * Initialize tab navigation functionality
 */
function initTabNavigation() {
    document.querySelectorAll('.adsk-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            // Update active tab
            const tabList = this.parentElement;
            tabList.querySelectorAll('.adsk-tab').forEach(t => 
                t.setAttribute('aria-selected', 'false'));
            this.setAttribute('aria-selected', 'true');
            
            // Show corresponding content
            const targetId = this.getAttribute('data-tab');
            const tabContainer = this.closest('.adsk-tabs');
            tabContainer.querySelectorAll('.adsk-tab-content').forEach(content => {
                content.style.display = content.id === targetId ? 'block' : 'none';
            });
            
            console.log(`🔄 Switched to tab: ${targetId}`);
        });
    });
}

// Make tab navigation globally available
window.initTabNavigation = initTabNavigation;

// Initialize tabs when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTabNavigation);
} else {
    initTabNavigation();
}
