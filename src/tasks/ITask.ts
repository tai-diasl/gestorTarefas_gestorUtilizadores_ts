import { TaskStatus } from './TaskStatus.js';

export interface ITask {
    title: string;
    completed: boolean;
    status: TaskStatus;

    getType(): string;
    moveTo(status: TaskStatus): void;
}