import { ITask } from './ITask.js';
import { TaskStatus } from './TaskStatus.js';

export class BugTask implements ITask {
  id: number;
  title: string;
  completed: boolean;
  status: TaskStatus;

  constructor(id: number, title: string) {
    this.id = id;
    this.title = title;
    this.completed = false;
    this.status = TaskStatus.CREATED;
  }

  getType(): string {
    return 'bug';
  }

  moveTo(newStatus: TaskStatus): void {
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