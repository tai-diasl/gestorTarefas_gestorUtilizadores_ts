export class AssignmentService {
    constructor() {
        this.taskToUsers = new Map();
        this.userToTasks = new Map();
    }
    assignUser(taskId, userId) {
        // adicionar user à task
        if (!this.taskToUsers.has(taskId)) {
            this.taskToUsers.set(taskId, []);
        }
        this.taskToUsers.get(taskId).push(userId);
        // adicionar task ao user
        if (!this.userToTasks.has(userId)) {
            this.userToTasks.set(userId, []);
        }
        this.userToTasks.get(userId).push(taskId);
    }
    unassignUser(taskId, userId) {
        // remover user da task
        if (this.taskToUsers.has(taskId)) {
            const users = this.taskToUsers.get(taskId);
            const index = users.indexOf(userId);
            if (index > -1) {
                users.splice(index, 1);
            }
        }
        // remover task do user
        if (this.userToTasks.has(userId)) {
            const tasks = this.userToTasks.get(userId);
            const index = tasks.indexOf(taskId);
            if (index > -1) {
                tasks.splice(index, 1);
            }
        }
    }
    // getUsersFromTask → lê taskToUsers
    getUsersFromTask(taskId) {
        return this.taskToUsers.get(taskId) || [];
    }
    //getTasksFromUser → lê userToTasks
    getTasksFromUser(userId) {
        return this.userToTasks.get(userId) || [];
    }
}
