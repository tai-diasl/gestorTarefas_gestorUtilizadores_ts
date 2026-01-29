import { getAllUsers } from './userService.js';
import { getAllTasks } from './taskService.js';
export class StatisticsService {
    countUsers() {
        return getAllUsers().length;
    }
    countTasks() {
        return getAllTasks().length;
    }
    countCompletedTasks() {
        return getAllTasks().filter(task => task.completed).length;
    }
    countActiveTasks() {
        return getAllTasks().filter(task => !task.completed).length;
    }
    tasksByStatus() {
        const tasks = getAllTasks();
        const statusCount = {};
        tasks.forEach(task => {
            const status = task.status;
            if (!statusCount[status]) {
                statusCount[status] = 0;
            }
            statusCount[status]++;
        });
        return statusCount;
    }
}
