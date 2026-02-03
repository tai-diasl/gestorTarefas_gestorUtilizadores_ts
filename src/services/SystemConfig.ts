export class SystemConfig {
  static appName: string = "Gestor Integrado 2.0";
  static version: string = "1.0.0";
  static environment: string = "development";

  static setEnvironment(env: string): void {
    SystemConfig.environment = env;
  }

  static getInfo(): { appName: string; version: string; environment: string } {
    return {
      appName: SystemConfig.appName,
      version: SystemConfig.version,
      environment: SystemConfig.environment
    };
  }
}

// com static não usamos o this, usamos o nome da classe