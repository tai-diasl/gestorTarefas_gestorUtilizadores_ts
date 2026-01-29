import { UserClass } from '../models/index.js';
import {
  toggleUserStatus,
  removeUser,
  getAllUsers
} from '../services/userService.js';
import { updateCounters } from './counters.js';

export function renderUsers(users: UserClass[] = getAllUsers()) {
    const container = document.getElementById('user-container') as HTMLDivElement;

    if (!container) {
        throw new Error('Container #user-container not found');
    }

    container.innerHTML = '';

    users.forEach(user => {
        const card = document.createElement('div');
        card.classList.add("card");

        const name = document.createElement('h3');
        name.textContent = user.name;

        const email = document.createElement("p");
        email.textContent = user.email;

        const status = document.createElement('p');
        status.textContent = user.isActive() ? "Ativo" : "Inativo";
        status.classList.add(user.isActive() ? "ativo" : "inativo");

        const roleText = document.createElement("p");
        roleText.textContent = `Role: ${user.getRole()}`;
        roleText.style.fontSize = "12px";
        roleText.style.color = "#666";
        roleText.style.fontWeight = "bold";

        const task = document.createElement("p");
        task.textContent = "0 tarefas atribuídas";
        task.classList.add("task");

        const btnToggle = document.createElement('button');
        btnToggle.textContent = user.isActive() ? "Desativar" : "Ativar";
        btnToggle.classList.add(user.isActive() ? "btnDesativar" : "btnAtivar");

        btnToggle.addEventListener('click', (event) => {
            event.stopPropagation();
            
            try {
                toggleUserStatus(user.getId());
                renderUsers();
                updateCounters();
            } catch (error) {
                if (error instanceof Error) {
                    alert(`Erro: ${error.message}`);
                }
            }
        });

        const btnRemove = document.createElement("button");
        btnRemove.textContent = "Remover";
        btnRemove.classList.add("btnRemover");
        btnRemove.addEventListener('click', (event) => {
            event.stopPropagation();

            const confirmed = confirm(
                `Tens a certeza de que desejas remover ${user.name}?`
            );

            if (confirmed) {
                try {
                    removeUser(user.getId());
                    renderUsers();
                    updateCounters();
                } catch (error) {
                    if (error instanceof Error) {
                        alert(`Erro: ${error.message}`);
                    }
                }
            }
        });

        card.append(name, email, status, roleText, task, btnToggle, btnRemove);
        container.appendChild(card);
    });
}