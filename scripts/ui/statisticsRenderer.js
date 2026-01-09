export class StatisticsRenderer {
    static render(stats, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = `
            <div class="stat-card">
                <div class="stat-value">${stats.totalWords}</div>
                <div class="stat-label">Palavras Totais</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.uniqueWords}</div>
                <div class="stat-label">Palavras Únicas</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.filteredWordsCount}</div>
                <div class="stat-label">Palavras Relevantes</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.uniqueFilteredWords}</div>
                <div class="stat-label">Palavras Únicas Relevantes</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.characters}</div>
                <div class="stat-label">Caracteres</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.sentences}</div>
                <div class="stat-label">Sentenças</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.paragraphs}</div>
                <div class="stat-label">Parágrafos</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.avgWordLength}</div>
                <div class="stat-label">Média de Letras por Palavra</div>
            </div>
        `;
    }
}