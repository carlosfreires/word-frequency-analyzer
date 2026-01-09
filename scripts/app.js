// Importações
import { EXAMPLE_TEXT } from './config/constants.js';
import { TextProcessor } from './services/textProcessor.js';
import { ThemeManager } from './ui/themeManager.js';
import { StatisticsRenderer } from './ui/statisticsRenderer.js';
import { FrequencyRenderer } from './ui/frequencyRenderer.js';
import { CloudRenderer } from './ui/cloudRenderer.js';
import { WordCloud } from './core/wordCloud.js';
import { DOMHelpers } from './utils/domHelpers.js';
import { Animations } from './utils/animations.js';

// Classe principal da aplicação
class WordInsightApp {
    constructor() {
        // Elementos DOM
        this.textInput = DOMHelpers.getElement('textInput');
        this.analyzeBtn = DOMHelpers.getElement('analyzeBtn');
        this.clearBtn = DOMHelpers.getElement('clearBtn');
        this.exampleBtn = DOMHelpers.getElement('exampleBtn');
        this.loadingIndicator = DOMHelpers.getElement('loadingIndicator');
        this.resultsContainer = DOMHelpers.getElement('resultsContainer');
        this.emptyState = DOMHelpers.getElement('emptyState');

        // Gerenciadores
        this.themeManager = new ThemeManager();
        this.cloudRenderer = new CloudRenderer('wordCountSlider', 'wordCountLabel');
        
        // Estado da aplicação
        this.currentWordData = [];
        
        this.init();
    }

    init() {
        // Inicializar tema
        this.themeManager.init();
        
        // Atualizar ano no footer
        DOMHelpers.updateCurrentYear();
        
        // Event listeners
        this.setupEventListeners();
        
        // Atualizar contador de caracteres inicial
        this.updateCharCount();
    }

    setupEventListeners() {
        // Text input
        this.textInput.addEventListener('input', () => this.updateCharCount());
        
        // Botões
        this.analyzeBtn.addEventListener('click', () => this.analyzeText());
        this.clearBtn.addEventListener('click', () => this.clearInterface());
        this.exampleBtn.addEventListener('click', () => this.loadExampleText());
        
        // Slider da nuvem de palavras
        this.cloudRenderer.slider.addEventListener('input', () => this.updateWordCloud());
    }

    updateCharCount() {
        DOMHelpers.updateCharCount('textInput', 'charCount');
    }

    loadExampleText() {
        this.textInput.value = EXAMPLE_TEXT;
        this.updateCharCount();
        this.analyzeText();
    }

    updateWordCloud() {
        if (this.currentWordData.length > 0) {
            const maxWords = this.cloudRenderer.getMaxWords();
            WordCloud.generate(this.currentWordData, maxWords, 'wordCloud');
        }
    }

    async analyzeText() {
        const text = this.textInput.value.trim();
        
        try {
            // Mostrar loading
            Animations.startLoading(this.loadingIndicator);
            Animations.hideWithAnimation(this.resultsContainer);
            DOMHelpers.hideElement(this.emptyState);
            
            // Processar texto
            const result = await this.processText(text);
            
            // Atualizar estado
            this.currentWordData = result.sortedWords;
            
            // Renderizar resultados
            this.renderResults(result);
            
            // Mostrar resultados com animação
            Animations.stopLoading(this.loadingIndicator);
            Animations.showWithAnimation(this.resultsContainer);
            
        } catch (error) {
            this.handleAnalysisError(error);
        }
    }

    async processText(text) {
        // Simular processamento assíncrono para não bloquear a UI
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    const result = TextProcessor.process(text);
                    resolve(result);
                } catch (error) {
                    reject(error);
                }
            }, 50); // Pequeno delay para mostrar o loading
        });
    }

    renderResults(result) {
        // Renderizar estatísticas
        StatisticsRenderer.render(result.stats, 'textStats');
        
        // Renderizar lista de frequência
        FrequencyRenderer.render(result.sortedWords, 'wordFrequencyList');
        
        // Renderizar nuvem de palavras
        const maxWords = this.cloudRenderer.getMaxWords();
        WordCloud.generate(result.sortedWords, maxWords, 'wordCloud');
    }

    handleAnalysisError(error) {
        console.error('Erro ao analisar texto:', error);
        alert(error.message || 'Ocorreu um erro ao analisar o texto. Por favor, tente novamente.');
        
        Animations.stopLoading(this.loadingIndicator);
        DOMHelpers.showElement(this.emptyState);
    }

    clearInterface() {
        this.textInput.value = '';
        this.currentWordData = [];
        
        // Limpar resultados
        DOMHelpers.getElement('textStats').innerHTML = '';
        DOMHelpers.getElement('wordFrequencyList').innerHTML = '';
        DOMHelpers.getElement('wordCloud').innerHTML = '';
        
        // Resetar interface
        Animations.hideWithAnimation(this.resultsContainer);
        Animations.stopLoading(this.loadingIndicator);
        DOMHelpers.showElement(this.emptyState);
        
        this.updateCharCount();
    }
}

// Inicializar aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    const app = new WordInsightApp();
    
    // Exportar para debugging (opcional)
    window.app = app;
});