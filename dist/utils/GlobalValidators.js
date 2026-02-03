export class GlobalValidators {
    static isValidEmail(email) {
        if (!email || email.trim().length === 0) {
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    }
    static isNonEmpty(text) {
        return text.trim().length > 0;
    }
    static isPositiveNumber(value) {
        return value > 0;
    }
    static minLength(text, size) {
        return text.trim().length >= size;
    }
}
