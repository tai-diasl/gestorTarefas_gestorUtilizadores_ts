/// import Users
import { UserClass } from './models/index.js';
import { UserRole } from './security/UserRole.js';
import { addUser, getAllUsers, getActiveUsers, loadInitialUsers } from './services/userService.js';
import { renderUsers } from './ui/renderUser.js';
import { updateCounters } from './ui/counters.js';

// import Tasks
import {loadInitialTasks, addTask, sortTasks, getAllTasks, clearCompleted} from './services/taskService.js';
import { renderTasks } from './ui/renderTask.js';

// DOM Users
const nameInput = document.querySelector("#nomeInput") as HTMLInputElement;
const emailInput = document.querySelector("#emailInput") as HTMLInputElement;
const userSearch = document.querySelector("#pesquisaInput") as HTMLInputElement;

const btnAddUser = document.querySelector("#btnAdicionarUtilizador") as HTMLButtonElement;
const btnSortUser = document.querySelector("#btnOrdenarUtilizadores") as HTMLButtonElement;
const btnFilterActive = document.querySelector("#btnFiltrarAtivos") as HTMLButtonElement;
const btnShowAll = document.querySelector("#btnMostrarTodos") as HTMLButtonElement;

const alertMessage = document.querySelector("#msgAlerta") as HTMLParagraphElement;

// DOM Tasks
const taskInput = document.querySelector("#newTask") as HTMLInputElement;
const taskSearch = document.querySelector("#pesquisa") as HTMLInputElement;
const categorySelect = document.querySelector("#categoria") as HTMLSelectElement;

const btnAddTask = document.querySelector("#btnAdicionarTarefa") as HTMLButtonElement;
const btnSortTasks = document.querySelector("#btnOrdenarTarefas") as HTMLButtonElement;
const btnClearCompleted = document.querySelector("#btnLimpar") as HTMLButtonElement;

const taskAlert = document.querySelector("#msgAlertaTarefa") as HTMLParagraphElement;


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
    const roleSelect = document.querySelector("#roleSelect") as HTMLSelectElement;
    const roleKey = roleSelect.value; 
    
    let selectedRole: UserRole;
    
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

    const newUser = new UserClass(
      Date.now(),
      name,
      email,
      selectedRole 
    );
    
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
    
  } catch (error) {
    if (error instanceof Error) {
      alertMessage.innerHTML = error.message;
    } else {
      alertMessage.innerHTML = "Erro ao adicionar utilizador";
    }
  }
});



userSearch.addEventListener("input", () => {
  const term = userSearch.value.toLowerCase();

  const filteredUsers = getAllUsers().filter(user =>
    user.name.toLowerCase().includes(term)
  );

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
  const category = categorySelect.value as any;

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