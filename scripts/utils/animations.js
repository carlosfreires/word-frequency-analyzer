export class Animations {
    static showWithAnimation(element, className = 'show') {
        if (element) {
            element.classList.add(className);
        }
    }

    static hideWithAnimation(element, className = 'show') {
        if (element) {
            element.classList.remove(className);
        }
    }

    static startLoading(loadingElement) {
        if (loadingElement) {
            loadingElement.style.display = 'flex';
        }
    }

    static stopLoading(loadingElement) {
        if (loadingElement) {
            loadingElement.style.display = 'none';
        }
    }
}