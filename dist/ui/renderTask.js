import { getAllTasks, toggleTask, removeTask, editTask } from '../services/taskService.js';
const list = document.querySelector("#lista");
const taskCounter = document.querySelector("#contadorTarefas");
const pendingAlert = document.querySelector("#alertaPendentes");
function updateCounter(tasks) {
    const pending = tasks.filter(t => !t.completed);
    taskCounter.textContent = `Pending: ${pending.length}`;
    if (pending.length >= 5) {
        pendingAlert.textContent = "Isto já virou uma bola de neve 😧";
    }
    else if (pending.length >= 3) {
        pendingAlert.textContent = "ATENÇÃO: Está começando a descontrolar...";
    }
    else if (pending.length >= 1) {
        pendingAlert.textContent = "Tudo está sob controle!";
    }
    else {
        pendingAlert.textContent = "";
    }
}
export function renderTasks(filtro = "") {
    list.innerHTML = "";
    const tasks = getAllTasks().filter(task => task.title.toLowerCase().includes(filtro.toLowerCase()));
    tasks.forEach(task => {
        const li = document.createElement("li");
        const categorySpan = document.createElement("span");
        categorySpan.textContent = task.category;
        categorySpan.style.fontWeight = "bold";
        switch (task.category) {
            case "Trabalho":
                categorySpan.style.color = "green";
                categorySpan.style.fontSize = "12px";
                break;
            case "Pessoal":
                categorySpan.style.color = "blueviolet";
                categorySpan.style.fontSize = "12px";
                break;
            case "Estudo":
                categorySpan.style.color = "orange";
                categorySpan.style.fontSize = "12px";
                break;
        }
        li.appendChild(categorySpan);
        const titleSpan = document.createElement("span");
        titleSpan.textContent = ` ${task.title}`;
        if (task.completed) {
            titleSpan.classList.add("concluida");
        }
        li.appendChild(titleSpan);
        if (task.completed && task.completionDate) {
            const dateSpan = document.createElement("small");
            const date = task.completionDate;
            const day = String(date.getDate()).padStart(2, "0");
            const month = String(date.getMonth() + 1).padStart(2, "0");
            const hour = String(date.getHours()).padStart(2, "0");
            const minute = String(date.getMinutes()).padStart(2, "0");
            dateSpan.textContent = ` (Concluída em: ${day}/${month} ${hour}:${minute})`;
            dateSpan.style.marginLeft = "2px";
            dateSpan.style.fontSize = "12px";
            dateSpan.style.color = "#666";
            li.appendChild(dateSpan);
        }
        const divButtons = document.createElement("div");
        const btnCompleted = document.createElement("button");
        btnCompleted.textContent = task.completed ? "Desmarcar" : "Concluir";
        btnCompleted.addEventListener("click", () => {
            toggleTask(task.getId());
            renderTasks(filtro);
        });
        const btnEdit = document.createElement("button");
        btnEdit.textContent = "Editar";
        btnEdit.classList.add("btnEditar");
        btnEdit.addEventListener("click", () => {
            const newTitle = prompt("Editar task:", task.title);
            if (newTitle && newTitle.trim()) {
                editTask(task.getId(), newTitle);
                renderTasks(filtro);
            }
        });
        const btnRemove = document.createElement("button");
        btnRemove.textContent = "Remover";
        btnRemove.classList.add("btnRemover");
        btnRemove.addEventListener("click", () => {
            const confirmation = confirm(`Tens a certeza que desejas remover '${task.title}'?`);
            if (confirmation) {
                removeTask(task.getId());
                renderTasks(filtro);
            }
        });
        divButtons.append(btnCompleted, btnEdit, btnRemove);
        li.appendChild(document.createElement("br"));
        li.appendChild(divButtons);
        list.appendChild(li);
    });
    updateCounter(tasks);
}
