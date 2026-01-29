
import { getAllUsers } from './userService.js';
import { getAllTasks } from './taskService.js';
import { TaskStatus } from '../tasks/TaskStatus.js';

export class StatisticsService {
  countUsers(): number {
    return getAllUsers().length;
  }

  countTasks(): number {
    return getAllTasks().length;
  }

  countCompletedTasks(): number {
    return getAllTasks().filter(task => task.completed).length;
  }

  countActiveTasks(): number {
    return getAllTasks().filter(task => !task.completed).length;
  }

  tasksByStatus(): { [key: string]: number } {
    const tasks = getAllTasks();
    const statusCount: { [key: string]: number } = {};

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



