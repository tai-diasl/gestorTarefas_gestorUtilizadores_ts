import { TaskStatus } from './TaskStatus.js';
export class BugTask {
    constructor(id, title) {
        this.id = id;
        this.title = title;
        this.completed = false;
        this.status = TaskStatus.CREATED;
    }
    getType() {
        return 'bug';
    }
    moveTo(newStatus) {
        if (newStatus === TaskStatus.ARCHIVED && this.status !== TaskStatus.COMPLETED) {
            throw new Error('Só é possível arquivar bugs concluídos');
        }
        this.status = newStatus;
        if (newStatus === TaskStatus.COMPLETED) {
            this.completed = true;
        }
        if (newStatus !== TaskStatus.COMPLETED) {
            this.completed = false;
        }
    }
}
