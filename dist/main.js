/// import Users
import { UserClass } from './models/index.js';
import { UserRole } from './security/UserRole.js';
import { addUser, getAllUsers, getActiveUsers, loadInitialUsers } from './services/userService.js';
import { renderUsers } from './ui/renderUser.js';
import { updateCounters } from './ui/counters.js';
// import Tasks
import { loadInitialTasks, addTask, sortTasks, clearCompleted } from './services/taskService.js';
import { renderTasks } from './ui/renderTask.js';
// DOM Users
const nameInput = document.querySelector("#nomeInput");
const emailInput = document.querySelector("#emailInput");
const userSearch = document.querySelector("#pesquisaInput");
const btnAddUser = document.querySelector("#btnAdicionarUtilizador");
const btnSortUser = document.querySelector("#btnOrdenarUtilizadores");
const btnFilterActive = document.querySelector("#btnFiltrarAtivos");
const btnShowAll = document.querySelector("#btnMostrarTodos");
const alertMessage = document.querySelector("#msgAlerta");
// DOM Tasks
const taskInput = document.querySelector("#newTask");
const taskSearch = document.querySelector("#pesquisa");
const categorySelect = document.querySelector("#categoria");
const btnAddTask = document.querySelector("#btnAdicionarTarefa");
const btnSortTasks = document.querySelector("#btnOrdenarTarefas");
const btnClearCompleted = document.querySelector("#btnLimpar");
const taskAlert = document.querySelector("#msgAlertaTarefa");
btnAddUser.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    if (!name) {
        alertMessage.innerHTML = "Preencha o nome";
        return;
    }
    if (name.length < 3) {
        alertMessage.innerHTML = "Mínimo de 3 caracteres";
        return;
    }
    if (!email) {
        alertMessage.innerHTML = "Preencha o email";
        return;
    }
    try {
        const roleSelect = document.querySelector("#roleSelect");
        const roleKey = roleSelect.value;
        let selectedRole;
        switch (roleKey) {
            case 'ADMIN':
                selectedRole = UserRole.ADMIN;
                break;
            case 'MANAGER':
                selectedRole = UserRole.MANAGER;
                break;
            case 'MEMBER':
                selectedRole = UserRole.MEMBER;
                break;
            case 'VIEWER':
                selectedRole = UserRole.VIEWER;
                break;
            default:
                selectedRole = UserRole.MEMBER;
        }
        const newUser = new UserClass(Date.now(), name, email, selectedRole);
        addUser(newUser);
        renderUsers();
        updateCounters();
        nameInput.value = "";
        emailInput.value = "";
        alertMessage.innerHTML = "";
        userSearch.value = "";
        alertMessage.style.color = "green";
        alertMessage.innerHTML = "Utilizador adicionado com sucesso!";
        setTimeout(() => {
            alertMessage.innerHTML = "";
            alertMessage.style.color = "#f00";
        }, 2000);
    }
    catch (error) {
        if (error instanceof Error) {
            alertMessage.innerHTML = error.message;
        }
        else {
            alertMessage.innerHTML = "Erro ao adicionar utilizador";
        }
    }
});
userSearch.addEventListener("input", () => {
    const term = userSearch.value.toLowerCase();
    const filteredUsers = getAllUsers().filter(user => user.name.toLowerCase().includes(term));
    renderUsers(filteredUsers);
    updateCounters(filteredUsers);
});
let isAtoZ = true;
btnSortUser.addEventListener("click", () => {
    const users = getAllUsers().sort((a, b) => {
        return isAtoZ ?
            a.name.localeCompare(b.name) :
            b.name.localeCompare(a.name);
    });
    renderUsers(users);
    updateCounters(users);
    isAtoZ = !isAtoZ;
    btnSortUser.innerHTML = isAtoZ ? "Ordenar A-Z" : "Ordenar Z-A";
});
btnFilterActive.addEventListener("click", () => {
    const activeUsers = getActiveUsers();
    renderUsers(activeUsers);
    updateCounters(activeUsers);
});
btnShowAll.addEventListener("click", () => {
    renderUsers();
    updateCounters();
});
// Tasks
btnAddTask.addEventListener("click", () => {
    const title = taskInput.value.trim();
    const category = categorySelect.value;
    if (!title) {
        taskAlert.textContent = "Preencha a tarefa";
        return;
    }
    if (title.length < 3) {
        taskAlert.textContent = "Mínimo de 3 caracteres";
        return;
    }
    addTask(title, category);
    taskInput.value = "";
    taskSearch.value = "";
    taskAlert.textContent = "";
    renderTasks();
});
taskSearch.addEventListener("input", () => {
    renderTasks(taskSearch.value);
});
btnSortTasks.addEventListener("click", () => {
    sortTasks();
    taskSearch.value = "";
    renderTasks();
});
btnClearCompleted.addEventListener("click", () => {
    clearCompleted();
    taskSearch.value = "";
    renderTasks();
});
loadInitialUsers();
renderUsers();
updateCounters();
loadInitialTasks();
renderTasks();
