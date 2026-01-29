import { getAllUsers } from '../services/userService.js';
const totalUsers = document.querySelector("#contadorUtilizadores");
const activeUsers = document.querySelector("#contadorAtivos");
const inactiveUsers = document.querySelector("#contadorInativos");
const percent = document.querySelector("#exibirPercentual");
export function updateCounters(users = getAllUsers()) {
    const total = users.length;
    const active = users.filter(u => u.isActive()).length;
    const inactive = total - active;
    const percentage = total === 0 ? 0 : (active / total) * 100;
    totalUsers.textContent = `Total de utilizadores: ${total}`;
    activeUsers.textContent = `Ativos: ${active}`;
    inactiveUsers.textContent = `Inativos: ${inactive}`;
    percent.textContent = `${percentage.toFixed(0)}% de Ativos`;
}
