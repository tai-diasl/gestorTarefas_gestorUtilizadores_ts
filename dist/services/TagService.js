export class TagService {
    constructor() {
        this.taskTags = new Map();
    }
    addTag(taskId, tag) {
        if (!this.taskTags.has(taskId)) {
            this.taskTags.set(taskId, []);
        }
        const tags = this.taskTags.get(taskId);
        if (!tags.includes(tag)) {
            tags.push(tag);
        }
    }
    removeTag(taskId, tag) {
        if (!this.taskTags.has(taskId)) {
            return;
        }
        const tags = this.taskTags.get(taskId);
        const filteredTags = tags.filter(t => t !== tag);
        this.taskTags.set(taskId, filteredTags);
    }
    getTags(taskId) {
        return this.taskTags.get(taskId) || [];
    }
    getTasksByTag(tag) {
        const taskIds = [];
        this.taskTags.forEach((tags, taskId) => {
            if (tags.includes(tag)) {
                taskIds.push(taskId);
            }
        });
        return taskIds;
    }
}
