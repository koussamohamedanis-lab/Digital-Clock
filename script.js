/**
 * Digital Clock Application
 * Supports 24-hour and 12-hour (AM/PM) formats with dark mode
 */

class DigitalClock {
    constructor() {
        this.is24h = true;
        this.clockElement = document.getElementById('horloge');
        this.switchFormatBtn = document.getElementById('switchFormat');
        this.darkModeBtn = document.getElementById('darkMode');
        this.initEventListeners();
        this.start();
    }

    /**
     * Initialize event listeners for buttons
     */
    initEventListeners() {
        this.switchFormatBtn.addEventListener('click', () => this.toggleFormat());
        this.darkModeBtn.addEventListener('click', () => this.toggleDarkMode());
    }

    /**
     * Update the clock display every second
     */
    start() {
        this.updateClock();
        setInterval(() => this.updateClock(), 1000);
    }

    /**
     * Format and update the clock display
     */
    updateClock() {
        const now = new Date();
        const timeString = this.formatTime(now);
        this.clockElement.textContent = timeString;
    }

    /**
     * Format time based on current format setting
     * @param {Date} date - The date object to format
     * @returns {string} - Formatted time string
     */
    formatTime(date) {
        let hours = date.getHours();
        let minutes = date.getMinutes();
        let seconds = date.getSeconds();
        let period = '';

        if (!this.is24h) {
            period = hours >= 12 ? ' PM' : ' AM';
            hours = hours % 12;
            hours = hours || 12;
        }

        return `${this.padZero(hours)}:${this.padZero(minutes)}:${this.padZero(seconds)}${period}`;
    }

    /**
     * Pad a number with leading zero if less than 10
     * @param {number} num - The number to pad
     * @returns {string} - Padded number as string
     */
    padZero(num) {
        return num < 10 ? '0' + num : num;
    }

    /**
     * Toggle between 24-hour and 12-hour format
     */
    toggleFormat() {
        this.is24h = !this.is24h;
        this.updateClock();
    }

    /**
     * Toggle dark mode
     */
    toggleDarkMode() {
        document.body.classList.toggle('dark');
        this.saveDarkModePreference();
    }

    /**
     * Save dark mode preference to localStorage
     */
    saveDarkModePreference() {
        const isDark = document.body.classList.contains('dark');
        localStorage.setItem('darkMode', isDark);
    }

    /**
     * Load dark mode preference from localStorage
     */
    loadDarkModePreference() {
        const isDark = localStorage.getItem('darkMode') === 'true';
        if (isDark) {
            document.body.classList.add('dark');
        }
    }
}

// Initialize the clock when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const clock = new DigitalClock();
    clock.loadDarkModePreference();
});
