import { Comment } from '../models/Comment.js';
export class CommentService {
    constructor() {
        this.comments = [];
        this.nextId = 1;
    }
    addComment(taskId, userId, message) {
        const comment = new Comment(this.nextId, taskId, userId, message);
        this.comments.push(comment);
        this.nextId++;
    }
    getComments(taskId) {
        return this.comments.filter(comment => comment.taskId === taskId);
    }
    deleteComment(commentId) {
        this.comments = this.comments.filter(comment => comment.id !== commentId);
    }
}
