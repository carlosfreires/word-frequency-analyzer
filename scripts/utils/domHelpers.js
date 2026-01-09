export class DOMHelpers {
    static getElement(id) {
        return document.getElementById(id);
    }

    static showElement(element) {
        if (element) element.style.display = '';
    }

    static hideElement(element) {
        if (element) element.style.display = 'none';
    }

    static addClass(element, className) {
        if (element) element.classList.add(className);
    }

    static removeClass(element, className) {
        if (element) element.classList.remove(className);
    }

    static updateCharCount(textAreaId, countId) {
        const textArea = document.getElementById(textAreaId);
        const countElement = document.getElementById(countId);
        
        if (textArea && countElement) {
            const count = textArea.value.length;
            countElement.textContent = `${count} caracteres`;
        }
    }

    static updateCurrentYear(elementId = 'currentYear') {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = new Date().getFullYear();
        }
    }
}