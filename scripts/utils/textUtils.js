export class TextUtils {
    static generateStats(text, words, filteredWords) {
        const totalWords = words.length;
        const uniqueWords = new Set(words).size;
        const filteredWordsCount = filteredWords.length;
        const uniqueFilteredWords = new Set(filteredWords).size;
        
        return {
            totalWords,
            uniqueWords,
            filteredWordsCount,
            uniqueFilteredWords,
            characters: text.length,
            sentences: text.split(/[.!?]+/).filter(s => s.trim().length > 0).length,
            paragraphs: text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length,
            avgWordLength: (words.join('').length / totalWords).toFixed(2)
        };
    }

    static validateText(text) {
        if (!text || text.trim().length === 0) {
            return { isValid: false, message: 'Por favor, insira algum texto para analisar.' };
        }
        
        if (text.length < 10) {
            return { isValid: false, message: 'O texto é muito curto. Insira pelo menos 10 caracteres.' };
        }
        
        return { isValid: true };
    }
}