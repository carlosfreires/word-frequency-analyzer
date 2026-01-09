export class FrequencyRenderer {
    static render(wordsData, containerId, limit = 30) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = '';
        
        const topWords = wordsData.slice(0, limit);
        
        topWords.forEach(([word, count], index) => {
            const wordItem = document.createElement('div');
            wordItem.className = 'word-item';
            wordItem.style.animationDelay = `${index * 0.05}s`;
            wordItem.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="color: var(--gray); font-size: 0.9rem; min-width: 20px;">${index + 1}</span>
                    <span class="word-text">${word}</span>
                </div>
                <span class="word-count">${count}</span>
            `;
            container.appendChild(wordItem);
        });
    }
}