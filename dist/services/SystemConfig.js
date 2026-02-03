export class SystemConfig {
    static setEnvironment(env) {
        SystemConfig.environment = env;
    }
    static getInfo() {
        return {
            appName: SystemConfig.appName,
            version: SystemConfig.version,
            environment: SystemConfig.environment
        };
    }
}
SystemConfig.appName = "Gestor Integrado 2.0";
SystemConfig.version = "1.0.0";
SystemConfig.environment = "development";
// com static não usamos o this, usamos o nome da classe
