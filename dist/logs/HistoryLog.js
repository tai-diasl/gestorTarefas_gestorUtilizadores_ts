export class HistoryLog {
    constructor() {
        this.logs = [];
    }
    addLog(message) {
        const timestamp = new Date().toLocaleString('pt-PT');
        const logEntry = `[${timestamp}] ${message}`;
        this.logs.push(logEntry);
        console.log(`LOG: ${logEntry}`);
    }
    getLogs() {
        return [...this.logs];
    }
    clearLogs() {
        this.logs = [];
        console.log('Histórico limpo!');
    }
}
