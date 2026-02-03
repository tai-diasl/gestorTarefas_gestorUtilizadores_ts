/// import Users
import { UserClass } from './models/index.js';
import { UserRole } from './security/UserRole.js';
import { BaseEntity } from './models/BaseEntity.js'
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




// Exercício 7 do Exercício Guiado Aula 5 - Integração prática 
import { SystemConfig } from './services/SystemConfig.js';
import { IdGenerator } from './utils/IdGenerator.js';
import { SystemLogger } from './logs/SystemLogger.js';
import { GlobalValidators } from './utils/GlobalValidators.js';
import { BusinessRules } from './services/BusinessRules.js';


SystemLogger.log('Ex1️- Configurar sistema');
SystemConfig.setEnvironment('desenvolvimento');
SystemConfig.version = '2.0.0';
const config = SystemConfig.getInfo(); 
SystemLogger.log(`Configuração: ${config.appName} v${config.version} [${config.environment}]`);



SystemLogger.log('Ex2- Gerar IDs');
const id1 = IdGenerator.generate(); 
const id2 = IdGenerator.generate();
SystemLogger.log(`IDs gerados: ${id1}, ${id2}`);



SystemLogger.log('Ex3- Validar dados');
const email1 = 'tais@email.com';
const email2 = 'email_invalido';
if (GlobalValidators.isValidEmail(email1)) {
  SystemLogger.log(`Email válido: ${email1}`);
} else {
  SystemLogger.log(`Email inválido: ${email1}`);
}

if (GlobalValidators.isValidEmail(email2)) {
  SystemLogger.log(`Email válido: ${email2}`);
} else {
  SystemLogger.log(`Email inválido: ${email2}`);
}
const titulo1 = 'Tarefa válida';
const titulo2 = 'AB';
if (GlobalValidators.minLength(titulo1, 3)) {
  SystemLogger.log(`Título válido: "${titulo1}"`);
} else {
  SystemLogger.log(`Título muito curto: "${titulo1}"`);
}

if (GlobalValidators.minLength(titulo2, 3)) {
  SystemLogger.log(`Título válido: "${titulo2}"`);
} else {
  SystemLogger.log(`Título muito curto: "${titulo2}"`);
}


SystemLogger.log('Ex4- Aplicar regras');
const userComTarefas = 5;
const userSemTarefas = 0;
if (BusinessRules.canUserBeDeactivated(userComTarefas)) {
  SystemLogger.log(`Utilizador com ${userComTarefas} tarefas pode ser desativado`);
} else {
  SystemLogger.log(`Utilizador com ${userComTarefas} tarefas NÃO pode ser desativado`);
}

if (BusinessRules.canUserBeDeactivated(userSemTarefas)) {
  SystemLogger.log(`Utilizador com ${userSemTarefas} tarefas pode ser desativado`);
} else {
  SystemLogger.log(`Utilizador com ${userSemTarefas} tarefas NÃO pode ser desativado`);
}
const taskBloqueada = true;
const taskNormal = false;
if (BusinessRules.canTaskBeCompleted(taskBloqueada)) {
  SystemLogger.log(`Tarefa bloqueada pode ser concluída`);
} else {
  SystemLogger.log(`Tarefa bloqueada NÃO pode ser concluída`);
}

if (BusinessRules.canTaskBeCompleted(taskNormal)) {
  SystemLogger.log(`Tarefa normal pode ser concluída`);
} else {
  SystemLogger.log(`Tarefa normal NÃO pode ser concluída`);
}


console.log('\n5- Registar logs\n');
const allLogs = SystemLogger.getLogs();
allLogs.forEach((log, index) => {
  console.log(`${index + 1}. ${log}`);
});
console.log(`\nTotal de logs registados: ${allLogs.length}`);
console.log(`Total de entidades criadas: ${BaseEntity.getTotalEntities()}\n`);

SystemLogger.log('Sistema iniciado com sucesso!');
// os resultados já foram impressos no fluxo




loadInitialUsers();
renderUsers();
updateCounters();

loadInitialTasks();
renderTasks();




console.log('\nExercícios Guiados 6\n');
import { EntityList } from './utils/EntityList.js';
import { TaskClass } from './models/index.js';
import { SimpleCache } from './utils/SimpleCache.js';
import { Favorites } from './utils/Favorites.js';
import { Paginator } from './utils/Paginator.js';

// Testes obrigatórios
console.log('Exercício 1 - Lista Genérica de entidades');
const userList = new EntityList<UserClass>();
const user1 = new UserClass(100, 'tereza', 'tereza@email.com', UserRole.MEMBER);
const user2 = new UserClass(101, 'Taís', 'tais@email.com', UserRole.ADMIN);
userList.add(user1);
userList.add(user2);
const taskList = new EntityList<TaskClass>();
const task1 = new TaskClass(200, 'Aprender TypeScript', 'Estudo');
taskList.add(task1);
console.log('Users na lista:', userList.getAll());
console.log('Tasks na lista:', taskList.getAll());


console.log('\nExercício 2 — Cache genérica por ID');
const userCache = new SimpleCache<number, UserClass>();
userCache.set(1, user1);
console.log(userCache.get(1));
const taskCache = new SimpleCache<number, TaskClass>();
taskCache.set(10, task1);
console.log(taskCache.get(10));


console.log('\nExercício 3 — Favoritos genéricos');
const favUsers = new Favorites<UserClass>();
favUsers.add(user1);
favUsers.add(user2);
favUsers.remove(user1);
console.log(favUsers.getAll());
const favTasks = new Favorites<TaskClass>();
favTasks.add(task1);
console.log(favTasks.exists(task1));



console.log('\nExercício 4 — Paginador genérico');
const user3 = new UserClass(102, 'Ottolino', 'ottolino@email.com', UserRole.MEMBER);
const user4 = new UserClass(103, 'Julie', 'julie@email.com', UserRole.MEMBER);
const user5 = new UserClass(104, 'Pitt', 'pitt@email.com', UserRole.MEMBER);
userList.add(user3);
userList.add(user4);
userList.add(user5);
const paginator = new Paginator<UserClass>();
const page1 = paginator.paginate(userList.getAll(), 1, 2);
const page2 = paginator.paginate(userList.getAll(), 2, 2);
const page3 = paginator.paginate(userList.getAll(), 3, 2);
console.log('Página 1 (2 itens):', page1.map(u => u.name));
console.log('Página 2 (2 itens):', page2.map(u => u.name));
console.log('Página 3 (2 itens):', page3.map(u => u.name));



console.log('\nExercícios Autónomos 6\n');
import { TagManager } from './utils/TagManager.js';
import { WatcherSystem } from './utils/WatcherSystem.js';
import { PriorityManager } from './utils/PriorityManager.js';
import { RatingSystem } from './utils/RatingSystem.js';
import { DependencyGraph } from './utils/DependencyGraph.js';


// Criando alguns dados de teste
const testTask1 = new TaskClass(300, 'Implementar login', 'Trabalho');
const testTask2 = new TaskClass(301, 'Criar API', 'Trabalho');
const testTask3 = new TaskClass(302, 'Testar sistema', 'Trabalho');
const testUser1 = new UserClass(200, 'Taís', 'tais@email.com', UserRole.MEMBER);
const testUser2 = new UserClass(201, 'Cíntia', 'cintia@email.com', UserRole.ADMIN);



console.log('Exercício A1 — Sistema genérico de etiquetas (Tags)');
const tagManager = new TagManager<TaskClass>();
tagManager.addTag(testTask1, 'urgente');
tagManager.addTag(testTask1, 'backend');
console.log("Autónomo1:", tagManager.getTags(testTask1));



console.log('\nExercício A2 — Sistema genérico de subscrições (watchers)');
const watcherSystem = new WatcherSystem<TaskClass, UserClass>();
watcherSystem.watch(testTask1, testUser1);
watcherSystem.watch(testTask1, testUser2);
console.log("Autónomo2:", watcherSystem.getWatchers(testTask1));



console.log('\nExercício A3 — Sistema genérico de prioridades');
const priorityManager = new PriorityManager<TaskClass>();
priorityManager.setPriority(testTask1, 5);
priorityManager.setPriority(testTask2, 1);
console.log('Autónomo3:', priorityManager.getPriority(testTask1));



console.log('\nExercício A4 — Sistema genérico de avaliações (ratings)');
const ratingSystem = new RatingSystem<TaskClass>();
ratingSystem.rate(testTask1, 5);
ratingSystem.rate(testTask1, 4);

console.log('Autónomo4', ratingSystem.getAverage(testTask1).toFixed(2));;



console.log('\nExercício A5 — Sistema genérico de dependências');
const depGraph = new DependencyGraph<TaskClass>();
depGraph.addDependency(testTask2, testTask1);
depGraph.addDependency(testTask3, testTask2); 

console.log('Autónomo5', depGraph.getDependencies(testTask2));
