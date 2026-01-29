import { BaseEntity } from './BaseEntity.js';
import { TaskStatus } from '../tasks/TaskStatus.js';
export class TaskClass extends BaseEntity {
    constructor(id, title, category, completed = false, completionDate) {
        super(id);
        if (!title || title.trim().length === 0) {
            throw new Error('Preencha a tarefa');
        }
        if (title.trim().length < 3) {
            throw new Error('Mínimo de 3 caracteres');
        }
        this._title = title.trim();
        this._completed = completed;
        this._completionDate = completionDate;
        this._category = category;
        this._status = completed ? TaskStatus.COMPLETED : TaskStatus.CREATED;
    }
    // getters
    get title() {
        return this._title;
    }
    get completed() {
        return this._completed;
    }
    get completionDate() {
        return this._completionDate;
    }
    get category() {
        return this._category;
    }
    get status() {
        return this._status;
    }
    // setters
    set title(newTitle) {
        if (!newTitle || newTitle.trim().length === 0) {
            throw new Error('Preencha a tarefa');
        }
        if (newTitle.trim().length < 3) {
            throw new Error('Mínimo de 3 caracteres');
        }
        this._title = newTitle.trim();
    }
    set category(newCategory) {
        this._category = newCategory;
    }
    getType() {
        return this._category;
    }
    moveTo(newStatus) {
        if (this._status === TaskStatus.COMPLETED && newStatus === TaskStatus.IN_PROGRESS) {
            throw new Error('Não é possível reabrir uma tarefa concluída diretamente. Desarquive primeiro.');
        }
        if (newStatus === TaskStatus.ARCHIVED && this._status !== TaskStatus.COMPLETED) {
            throw new Error('Só é possível arquivar tarefas concluídas');
        }
        const oldStatus = this._status;
        this._status = newStatus;
        if (newStatus === TaskStatus.COMPLETED) {
            this._completed = true;
            this._completionDate = new Date();
        }
        if (oldStatus === TaskStatus.COMPLETED && newStatus !== TaskStatus.COMPLETED) {
            this._completed = false;
            this._completionDate = undefined;
        }
        console.log(`Tarefa "${this._title}" movida de ${oldStatus} para ${newStatus}`);
    }
    toggleCompleted() {
        this._completed = !this._completed;
        this._completionDate = this._completed ? new Date() : undefined;
        this._status = this._completed ? TaskStatus.COMPLETED : TaskStatus.IN_PROGRESS;
    }
    getTaskInfo() {
        return `[${this._status}] ${this._title} (${this._category}) - ${this._completed ? 'Concluída' : 'Pendente'}`;
    }
}
