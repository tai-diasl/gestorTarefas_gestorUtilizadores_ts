export class HistoryLog {
  private logs: string[] = [];

  addLog(message: string): void {
    const timestamp = new Date().toLocaleString('pt-PT');
    const logEntry = `[${timestamp}] ${message}`;
    
    this.logs.push(logEntry);
    
    console.log(`LOG: ${logEntry}`);
  }

  getLogs(): string[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
    console.log('Histórico limpo!');
  }
}