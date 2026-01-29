import { getAllUsers } from './userService.js';
import { getAllTasks } from './taskService.js';
export class BackupService {
    exportUsers() {
        return [...getAllUsers()];
    }
    exportTasks() {
        return [...getAllTasks()];
    }
    exportAssignments() {
        return {};
    }
    exportAll() {
        return {
            users: this.exportUsers(),
            tasks: this.exportTasks(),
            assignments: this.exportAssignments(),
            exportedAt: new Date()
        };
    }
}
