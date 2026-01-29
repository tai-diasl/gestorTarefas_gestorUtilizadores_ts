import { TaskClass } from '../models/task.js';
import { UserClass } from '../models/user.js';
import { TaskStatus } from '../tasks/TaskStatus.js';
import { HistoryLog } from '../logs/HistoryLog.js';
import { NotificationService } from '../notifications/NotificationService.js';

export class AutomationRulesService {
  private historyLog: HistoryLog;
  private notificationService: NotificationService;

  constructor(historyLog: HistoryLog, notificationService: NotificationService) {
    this.historyLog = historyLog;
    this.notificationService = notificationService;
  }

  applyRules(task: TaskClass): void {
    if (task.status === TaskStatus.COMPLETED) {
      this.historyLog.addLog(`Tarefa #${task.getId()} "${task.title}" foi concluída`);
    }

    if (task.status === TaskStatus.BLOCKED) {
      this.notificationService.notifyAdmins(`Tarefa #${task.getId()} "${task.title}" está bloqueada!`);
    }
  }

  applyUserRules(user: UserClass): void {
    if (!user.isActive()) {
      this.historyLog.addLog(`Utilizador #${user.getId()} "${user.name}" foi desativado`);
      this.notificationService.notifyAdmins(`Utilizador "${user.name}" foi desativado e suas atribuições devem ser revisadas`);
    }
  }
}