import { TaskClass } from '../models/task.js';
let tasks = [];
export function loadInitialTasks() {
    const fakeTasks = [
        new TaskClass(1, "Estudar TypeScript", "Estudo"),
        new TaskClass(2, "Compras da semana", "Pessoal"),
        new TaskClass(3, "Preparar reunião", "Trabalho")
    ];
    tasks.push(...fakeTasks);
}
export function addTask(title, category) {
    const newTask = new TaskClass(Date.now(), title, category);
    tasks.push(newTask);
}
export function removeTask(id) {
    tasks = tasks.filter(task => task.getId() !== id); // ✅ usa getId()
}
export function toggleTask(id) {
    const task = tasks.find(task => task.getId() === id); // ✅ usa getId()
    task === null || task === void 0 ? void 0 : task.toggleCompleted();
}
export function editTask(id, newTitle) {
    const task = tasks.find(task => task.getId() === id); // ✅ usa getId()
    if (!task) {
        return;
    }
    task.title = newTitle;
}
export function getAllTasks() {
    return [...tasks];
}
export function getPendingTasks() {
    return tasks.filter(task => !task.completed);
}
export function sortTasks() {
    tasks.sort((a, b) => a.title.localeCompare(b.title));
}
export function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
}
