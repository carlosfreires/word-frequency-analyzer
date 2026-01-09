export class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('themeToggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
    }

    init() {
        if (this.currentTheme === 'dark') {
            this.enableDarkMode();
        }
        
        this.themeToggle.addEventListener('click', () => this.toggle());
    }

    enableDarkMode() {
        document.body.classList.add('dark-mode');
        this.themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
        this.currentTheme = 'dark';
    }

    enableLightMode() {
        document.body.classList.remove('dark-mode');
        this.themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'light');
        this.currentTheme = 'light';
    }

    toggle() {
        if (this.currentTheme === 'light') {
            this.enableDarkMode();
        } else {
            this.enableLightMode();
        }
    }
}