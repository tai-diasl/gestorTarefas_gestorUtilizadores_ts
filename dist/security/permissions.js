import { UserRole } from './UserRole.js';
// pode criar tarefas
export function canCreateTask(role) {
    return role === UserRole.ADMIN ||
        role === UserRole.MANAGER ||
        role === UserRole.MEMBER;
}
// pode editar tarefas
export function canEditTask(role) {
    return role === UserRole.ADMIN ||
        role === UserRole.MANAGER ||
        role === UserRole.MEMBER;
}
// pode apagar tarefas
export function canDeleteTask(role) {
    // Apenas ADMIN pode apagar
    return role === UserRole.ADMIN;
}
// pode atribuir tarefas a outras pessoas
export function canAssignTask(role) {
    return role === UserRole.ADMIN ||
        role === UserRole.MANAGER;
}
