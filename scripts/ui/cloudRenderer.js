import { MIN_WORDS, MAX_WORDS, DEFAULT_MAX_WORDS } from '../config/constants.js';

export class CloudRenderer {
    constructor(sliderId, labelId) {
        this.slider = document.getElementById(sliderId);
        this.label = document.getElementById(labelId);
        this.maxWords = DEFAULT_MAX_WORDS;
        
        this.init();
    }

    init() {
        this.slider.min = MIN_WORDS;
        this.slider.max = MAX_WORDS;
        this.slider.value = DEFAULT_MAX_WORDS;
        
        this.updateLabel();
        
        this.slider.addEventListener('input', () => {
            this.maxWords = parseInt(this.slider.value);
            this.updateLabel();
        });
    }

    updateLabel() {
        this.label.textContent = `Máx. ${this.maxWords} palavras`;
    }

    getMaxWords() {
        return this.maxWords;
    }

    setMaxWords(value) {
        this.maxWords = Math.min(MAX_WORDS, Math.max(MIN_WORDS, value));
        this.slider.value = this.maxWords;
        this.updateLabel();
    }
}