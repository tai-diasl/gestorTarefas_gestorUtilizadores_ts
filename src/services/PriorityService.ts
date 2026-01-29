import { Priority } from '../utils/Priority.js'; //enum

export class PriorityService {
  // storage
  private priorities: Map<number, Priority> = new Map();

  // set
  setPriority(taskId: number, priority: Priority): void {
    this.priorities.set(taskId, priority);
  }

  // get
  getPriority(taskId: number): Priority | undefined {
    return this.priorities.get(taskId);
  }

  // filtro
  getHighPriorityTasks(): number[] {
    const highPriorityTaskIds: number[] = [];
    
    this.priorities.forEach((priority, taskId) => {
      if (priority === Priority.HIGH || priority === Priority.CRITICAL) {
        highPriorityTaskIds.push(taskId);
      }
    });

    return highPriorityTaskIds;
  }
}