import { Attachment } from '../models/Attachment.js';
export class AttachmentService {
    constructor() {
        this.attachments = [];
        this.nextId = 1;
    }
    addAttachment(taskId, filename, size, url) {
        const attachment = new Attachment(this.nextId, taskId, filename, size, url);
        this.attachments.push(attachment);
        this.nextId++;
    }
    getAttachments(taskId) {
        return this.attachments.filter(attachment => attachment.taskId === taskId);
    }
    removeAttachment(attachmentId) {
        this.attachments = this.attachments.filter(attachment => attachment.id !== attachmentId);
    }
}
