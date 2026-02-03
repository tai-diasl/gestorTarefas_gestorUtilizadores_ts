export class SystemLogger {
  private static logs: string[] = [];

  static log(message: string): void {
    const timestamp = new Date().toLocaleString('pt-PT');
    const logEntry = `[${timestamp}] ${message}`;
    SystemLogger.logs.push(logEntry);
    console.log(`${logEntry}`);
  }

  static getLogs(): string[] {
    return [...SystemLogger.logs];
  }

  static clear(): void {
    SystemLogger.logs = [];
    console.log('Logs limpos!');
  }
}