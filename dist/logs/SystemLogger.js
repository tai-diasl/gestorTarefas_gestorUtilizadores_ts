export class SystemLogger {
    static log(message) {
        const timestamp = new Date().toLocaleString('pt-PT');
        const logEntry = `[${timestamp}] ${message}`;
        SystemLogger.logs.push(logEntry);
        console.log(`${logEntry}`);
    }
    static getLogs() {
        return [...SystemLogger.logs];
    }
    static clear() {
        SystemLogger.logs = [];
        console.log('Logs limpos!');
    }
}
SystemLogger.logs = [];
