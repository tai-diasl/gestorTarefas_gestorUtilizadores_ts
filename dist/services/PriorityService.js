import { Priority } from '../utils/Priority.js'; //enum
export class PriorityService {
    constructor() {
        // storage
        this.priorities = new Map();
    }
    // set
    setPriority(taskId, priority) {
        this.priorities.set(taskId, priority);
    }
    // get
    getPriority(taskId) {
        return this.priorities.get(taskId);
    }
    // filtro
    getHighPriorityTasks() {
        const highPriorityTaskIds = [];
        this.priorities.forEach((priority, taskId) => {
            if (priority === Priority.HIGH || priority === Priority.CRITICAL) {
                highPriorityTaskIds.push(taskId);
            }
        });
        return highPriorityTaskIds;
    }
}
