export class DeadlineService {
    constructor() {
        this.deadlines = new Map();
    }
    setDeadline(taskId, date) {
        this.deadlines.set(taskId, date);
    }
    isExpired(taskId) {
        const deadline = this.deadlines.get(taskId);
        if (!deadline) {
            return false;
        }
        const now = new Date();
        return now > deadline;
    }
    getExpiredTasks() {
        const expiredTaskIds = [];
        this.deadlines.forEach((deadline, taskId) => {
            if (this.isExpired(taskId)) {
                expiredTaskIds.push(taskId);
            }
        });
        return expiredTaskIds;
    }
}
