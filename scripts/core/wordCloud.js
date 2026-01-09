export class WordCloud {
    static generate(wordsData, maxWords, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = '';
        
        const topWords = wordsData.slice(0, maxWords);
        const maxFrequency = topWords[0] ? topWords[0][1] : 1;
        
        topWords.forEach(([word, frequency]) => {
            const fontSize = 14 + (frequency / maxFrequency) * 46;
            const hue = (frequency / maxFrequency) * 240;
            
            const wordElement = document.createElement('span');
            wordElement.className = 'cloud-word';
            wordElement.textContent = word;
            wordElement.style.fontSize = `${fontSize}px`;
            wordElement.style.color = `hsl(${hue}, 70%, 50%)`;
            wordElement.style.backgroundColor = `hsla(${hue}, 70%, 50%, 0.1)`;
            wordElement.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;
            
            wordElement.addEventListener('click', () => {
                alert(`Palavra: ${word}\nFrequência: ${frequency}`);
            });
            
            container.appendChild(wordElement);
        });
    }
}