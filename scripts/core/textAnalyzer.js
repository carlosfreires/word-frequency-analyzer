import { STOP_WORDS } from '../config/constants.js';

export class TextAnalyzer {
    static tokenize(text) {
        return text
            .toLowerCase()
            .replace(/[^\w\sàáâãèéêìíîòóôõùúûç]/g, '')
            .split(/\s+/)
            .filter(word => word.length > 1);
    }

    static removeStopWords(words) {
        return words.filter(word => !STOP_WORDS.includes(word));
    }

    static countFrequency(words) {
        const frequencyMap = new Map();
        words.forEach(word => {
            frequencyMap.set(word, (frequencyMap.get(word) || 0) + 1);
        });
        return frequencyMap;
    }

    static sortByFrequency(frequencyMap) {
        return Array.from(frequencyMap.entries())
            .sort((a, b) => b[1] - a[1]);
    }
}