import { TaskStatus } from '../tasks/TaskStatus.js';
export class AutomationRulesService {
    constructor(historyLog, notificationService) {
        this.historyLog = historyLog;
        this.notificationService = notificationService;
    }
    applyRules(task) {
        if (task.status === TaskStatus.COMPLETED) {
            this.historyLog.addLog(`Tarefa #${task.getId()} "${task.title}" foi concluída`);
        }
        if (task.status === TaskStatus.BLOCKED) {
            this.notificationService.notifyAdmins(`Tarefa #${task.getId()} "${task.title}" está bloqueada!`);
        }
    }
    applyUserRules(user) {
        if (!user.isActive()) {
            this.historyLog.addLog(`Utilizador #${user.getId()} "${user.name}" foi desativado`);
            this.notificationService.notifyAdmins(`Utilizador "${user.name}" foi desativado e suas atribuições devem ser revisadas`);
        }
    }
}
