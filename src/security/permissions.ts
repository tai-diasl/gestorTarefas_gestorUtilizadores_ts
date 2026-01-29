import { UserRole } from './UserRole.js';

// pode criar tarefas
export function canCreateTask(role: UserRole): boolean {
    return role === UserRole.ADMIN || 
           role === UserRole.MANAGER || 
           role === UserRole.MEMBER;
}

// pode editar tarefas
export function canEditTask(role: UserRole): boolean {
    return role === UserRole.ADMIN || 
           role === UserRole.MANAGER || 
           role === UserRole.MEMBER;
}

// pode apagar tarefas
export function canDeleteTask(role: UserRole): boolean {
    // Apenas ADMIN pode apagar
    return role === UserRole.ADMIN;
}

// pode atribuir tarefas a outras pessoas
export function canAssignTask(role: UserRole): boolean {
    return role === UserRole.ADMIN || 
           role === UserRole.MANAGER;
}