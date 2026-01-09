import { TextAnalyzer } from '../core/textAnalyzer.js';
import { TextUtils } from '../utils/textUtils.js';

export class TextProcessor {
    static process(text) {
        const validation = TextUtils.validateText(text);
        if (!validation.isValid) {
            throw new Error(validation.message);
        }

        const words = TextAnalyzer.tokenize(text);
        const filteredWords = TextAnalyzer.removeStopWords(words);
        const frequencyMap = TextAnalyzer.countFrequency(filteredWords);
        const sortedWords = TextAnalyzer.sortByFrequency(frequencyMap);
        const stats = TextUtils.generateStats(text, words, filteredWords);

        return {
            words,
            filteredWords,
            frequencyMap,
            sortedWords,
            stats
        };
    }
}