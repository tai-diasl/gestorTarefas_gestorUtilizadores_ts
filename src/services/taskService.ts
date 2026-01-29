import { TaskClass, Category } from '../models/task.js';

let tasks: TaskClass[] = [];

export function loadInitialTasks(): void {
  const fakeTasks = [
  new TaskClass(1, "Estudar TypeScript", "Estudo"),
  new TaskClass(2, "Compras da semana", "Pessoal"),
  new TaskClass(3, "Preparar reunião", "Trabalho")
  ];

  tasks.push(...fakeTasks);
}


export function addTask(title: string, category: Category): void {
  const newTask = new TaskClass(Date.now(), title, category);
  tasks.push(newTask);
}


export function removeTask(id: number): void {
  tasks = tasks.filter(task => task.getId() !== id); // ✅ usa getId()
}


export function toggleTask(id: number): void {
  const task = tasks.find(task => task.getId() === id); // ✅ usa getId()
  task?.toggleCompleted();
}


export function editTask(id: number, newTitle: string): void {
  const task = tasks.find(task => task.getId() === id); // ✅ usa getId()
  if (!task) {
    return;
  }

  task.title = newTitle;
}


export function getAllTasks(): TaskClass[] {
  return [...tasks];
}


export function getPendingTasks(): TaskClass[] {
  return tasks.filter(task => !task.completed);
}


export function sortTasks(): void {
  tasks.sort((a, b) => a.title.localeCompare(b.title));
}


export function clearCompleted(): void {
  tasks = tasks.filter(task => !task.completed);
}