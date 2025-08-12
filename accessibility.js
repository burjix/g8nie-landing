// Accessibility Controls for g8nie Landing Page

class AccessibilityManager {
    constructor() {
        this.isReducedMotion = false;
        this.isHighContrast = false;
        this.isSoundEnabled = true;
        this.init();
    }

    init() {
        this.createAccessibilityPanel();
        this.bindKeyboardControls();
        this.checkUserPreferences();
    }

    createAccessibilityPanel() {
        const panel = document.createElement('div');
        panel.className = 'accessibility-panel';
        panel.innerHTML = `
            <button class="accessibility-toggle" aria-label="Toggle accessibility options">
                A11Y
            </button>
            <div class="accessibility-options" hidden>
                <h3>Accessibility Options</h3>
                <label>
                    <input type="checkbox" id="reduce-motion"> 
                    Reduce animations
                </label>
                <label>
                    <input type="checkbox" id="high-contrast"> 
                    High contrast mode
                </label>
                <label>
                    <input type="checkbox" id="disable-sound"> 
                    Disable sound effects
                </label>
                <button id="reset-preferences">Reset to defaults</button>
            </div>
        `;

        // Add CSS for accessibility panel
        const style = document.createElement('style');
        style.textContent = `
            .accessibility-panel {
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 10001;
                font-family: Arial, sans-serif;
            }

            .accessibility-toggle {
                background: rgba(0, 0, 0, 0.8);
                color: #00FF41;
                border: 2px solid #00FF41;
                padding: 8px 12px;
                border-radius: 4px;
                cursor: pointer;
                font-weight: bold;
                transition: all 0.3s ease;
            }

            .accessibility-toggle:hover,
            .accessibility-toggle:focus {
                background: #00FF41;
                color: #000;
                outline: 2px solid #fff;
                outline-offset: 2px;
            }

            .accessibility-options {
                position: absolute;
                top: 100%;
                right: 0;
                background: rgba(0, 0, 0, 0.95);
                border: 2px solid #00FF41;
                border-radius: 4px;
                padding: 15px;
                min-width: 200px;
                margin-top: 5px;
            }

            .accessibility-options h3 {
                color: #00FF41;
                margin: 0 0 10px 0;
                font-size: 14px;
            }

            .accessibility-options label {
                display: block;
                color: #fff;
                margin: 8px 0;
                cursor: pointer;
                font-size: 12px;
            }

            .accessibility-options input[type="checkbox"] {
                margin-right: 8px;
            }

            .accessibility-options button {
                background: #333;
                color: #fff;
                border: 1px solid #666;
                padding: 5px 10px;
                border-radius: 3px;
                cursor: pointer;
                font-size: 11px;
                margin-top: 10px;
                width: 100%;
            }

            .accessibility-options button:hover {
                background: #555;
            }

            /* High Contrast Mode */
            body.high-contrast {
                filter: contrast(2) brightness(1.2);
            }

            body.high-contrast .crt-screen {
                background: #000 !important;
            }

            body.high-contrast .main-text {
                color: #fff !important;
                text-shadow: 2px 2px 0 #000 !important;
            }

            /* Reduced Motion */
            body.reduced-motion * {
                animation-duration: 0.1s !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.1s !important;
            }

            body.reduced-motion .scan-lines,
            body.reduced-motion .static-noise,
            body.reduced-motion .dust-particle {
                animation: none !important;
            }

            /* Screen Reader Only */
            .sr-only {
                position: absolute;
                width: 1px;
                height: 1px;
                padding: 0;
                margin: -1px;
                overflow: hidden;
                clip: rect(0, 0, 0, 0);
                white-space: nowrap;
                border: 0;
            }
        `;
        document.head.appendChild(style);
        document.body.appendChild(panel);

        // Bind events
        this.bindAccessibilityEvents(panel);
    }

    bindAccessibilityEvents(panel) {
        const toggle = panel.querySelector('.accessibility-toggle');
        const options = panel.querySelector('.accessibility-options');
        const reduceMotion = panel.querySelector('#reduce-motion');
        const highContrast = panel.querySelector('#high-contrast');
        const disableSound = panel.querySelector('#disable-sound');
        const resetBtn = panel.querySelector('#reset-preferences');

        toggle.addEventListener('click', () => {
            const isHidden = options.hasAttribute('hidden');
            if (isHidden) {
                options.removeAttribute('hidden');
                toggle.setAttribute('aria-expanded', 'true');
            } else {
                options.setAttribute('hidden', '');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });

        reduceMotion.addEventListener('change', (e) => {
            this.isReducedMotion = e.target.checked;
            document.body.classList.toggle('reduced-motion', this.isReducedMotion);
            localStorage.setItem('a11y-reduce-motion', this.isReducedMotion);
        });

        highContrast.addEventListener('change', (e) => {
            this.isHighContrast = e.target.checked;
            document.body.classList.toggle('high-contrast', this.isHighContrast);
            localStorage.setItem('a11y-high-contrast', this.isHighContrast);
        });

        disableSound.addEventListener('change', (e) => {
            this.isSoundEnabled = !e.target.checked;
            localStorage.setItem('a11y-sound-enabled', this.isSoundEnabled);
        });

        resetBtn.addEventListener('click', () => {
            this.resetPreferences();
            reduceMotion.checked = false;
            highContrast.checked = false;
            disableSound.checked = false;
        });

        // Close panel when clicking outside
        document.addEventListener('click', (e) => {
            if (!panel.contains(e.target)) {
                options.setAttribute('hidden', '');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    bindKeyboardControls() {
        document.addEventListener('keydown', (e) => {
            // Alt + A: Toggle accessibility panel
            if (e.altKey && e.key === 'a') {
                e.preventDefault();
                document.querySelector('.accessibility-toggle').click();
            }
            
            // Alt + M: Toggle reduced motion
            if (e.altKey && e.key === 'm') {
                e.preventDefault();
                const checkbox = document.querySelector('#reduce-motion');
                checkbox.checked = !checkbox.checked;
                checkbox.dispatchEvent(new Event('change'));
            }
            
            // Alt + C: Toggle high contrast
            if (e.altKey && e.key === 'c') {
                e.preventDefault();
                const checkbox = document.querySelector('#high-contrast');
                checkbox.checked = !checkbox.checked;
                checkbox.dispatchEvent(new Event('change'));
            }

            // Escape: Close any open panels
            if (e.key === 'Escape') {
                const options = document.querySelector('.accessibility-options');
                options.setAttribute('hidden', '');
                document.querySelector('.accessibility-toggle').setAttribute('aria-expanded', 'false');
            }
        });
    }

    checkUserPreferences() {
        // Check for system preferences
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.isReducedMotion = true;
            document.body.classList.add('reduced-motion');
            document.querySelector('#reduce-motion').checked = true;
        }

        if (window.matchMedia('(prefers-contrast: high)').matches) {
            this.isHighContrast = true;
            document.body.classList.add('high-contrast');
            document.querySelector('#high-contrast').checked = true;
        }

        // Check localStorage
        const savedReduceMotion = localStorage.getItem('a11y-reduce-motion');
        if (savedReduceMotion === 'true') {
            this.isReducedMotion = true;
            document.body.classList.add('reduced-motion');
            document.querySelector('#reduce-motion').checked = true;
        }

        const savedHighContrast = localStorage.getItem('a11y-high-contrast');
        if (savedHighContrast === 'true') {
            this.isHighContrast = true;
            document.body.classList.add('high-contrast');
            document.querySelector('#high-contrast').checked = true;
        }

        const savedSoundEnabled = localStorage.getItem('a11y-sound-enabled');
        if (savedSoundEnabled === 'false') {
            this.isSoundEnabled = false;
            document.querySelector('#disable-sound').checked = true;
        }
    }

    resetPreferences() {
        this.isReducedMotion = false;
        this.isHighContrast = false;
        this.isSoundEnabled = true;
        
        document.body.classList.remove('reduced-motion', 'high-contrast');
        
        localStorage.removeItem('a11y-reduce-motion');
        localStorage.removeItem('a11y-high-contrast');
        localStorage.removeItem('a11y-sound-enabled');
    }

    // Method to check if sound should play
    shouldPlaySound() {
        return this.isSoundEnabled;
    }
}

// Initialize accessibility when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.a11yManager = new AccessibilityManager();
    
    // Add screen reader descriptions
    const mainMonitor = document.querySelector('.main-monitor');
    if (mainMonitor) {
        mainMonitor.setAttribute('role', 'button');
        mainMonitor.setAttribute('aria-label', 'Main CRT monitor displaying g8nie logo with glitch effects. Click to trigger intense glitch animation.');
        mainMonitor.setAttribute('tabindex', '0');
        
        // Add keyboard support for main monitor
        mainMonitor.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                mainMonitor.click();
            }
        });
    }

    // Add descriptions to side monitors
    const sideMonitors = document.querySelectorAll('.side-monitor');
    sideMonitors.forEach((monitor, index) => {
        monitor.setAttribute('role', 'img');
        const content = index === 0 ? 'system error messages' : 'terminal directory listing';
        monitor.setAttribute('aria-label', `Side CRT monitor ${index + 1} displaying ${content}`);
    });

    // Add live region for dynamic content
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.id = 'live-region';
    document.body.appendChild(liveRegion);

    // Announce interactions
    const originalClick = mainMonitor.onclick;
    mainMonitor.onclick = function(e) {
        if (originalClick) originalClick.call(this, e);
        document.getElementById('live-region').textContent = 'Glitch effect activated on main monitor';
    };
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AccessibilityManager;
}