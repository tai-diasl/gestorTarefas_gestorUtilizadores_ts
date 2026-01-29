import { getAllUsers } from './userService.js';
import { getAllTasks } from './taskService.js';
import { UserClass } from '../models/user.js';
import { TaskClass } from '../models/task.js';

export class BackupService {
    
    exportUsers(): UserClass[] {
      return [...getAllUsers()];
    }

    exportTasks(): TaskClass[] {
      return [...getAllTasks()];
    }

    exportAssignments(): any {
      return {};
    }

    exportAll(): any {
        return {
            users: this.exportUsers(),
            tasks: this.exportTasks(),
            assignments: this.exportAssignments(),
            exportedAt: new Date()
        };
    }
}