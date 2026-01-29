import { Attachment } from '../models/Attachment.js';

export class AttachmentService {
  private attachments: Attachment[] = [];
  private nextId: number = 1;

  addAttachment(taskId: number, filename: string, size: number, url: string): void {
    const attachment = new Attachment(this.nextId, taskId, filename, size, url);
    this.attachments.push(attachment);
    this.nextId++;
  }

  getAttachments(taskId: number): Attachment[] {
    return this.attachments.filter(attachment => attachment.taskId === taskId);
  }

  removeAttachment(attachmentId: number): void {
    this.attachments = this.attachments.filter(attachment => attachment.id !== attachmentId);
  }
}