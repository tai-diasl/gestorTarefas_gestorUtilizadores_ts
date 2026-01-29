import { UserRole } from '../security/UserRole.js';
import { canCreateTask, canEditTask, canDeleteTask, canAssignTask } from '../security/permissions.js';

let currentUserRole: UserRole = UserRole.MEMBER; 

export function getCurrentUserRole(): UserRole {
    return currentUserRole;
}

export function setCurrentUserRole(role: UserRole): void {
    currentUserRole = role;
    console.log(`🔐 Role alterado para: ${role}`);
    updatePermissionsUI();
}

export function updatePermissionsUI(): void {
    const role = getCurrentUserRole();

    const btnAddTask = document.querySelector("#btnAdicionarTarefa") as HTMLButtonElement;
    const btnClearCompleted = document.querySelector("#btnLimpar") as HTMLButtonElement;

    if (btnAddTask) {
        btnAddTask.disabled = !canCreateTask(role);
    }

    if (btnClearCompleted) {
        btnClearCompleted.disabled = !canDeleteTask(role);
    }

    showCurrentRole(role);
}

function showCurrentRole(role: UserRole): void {
    let roleIndicator = document.querySelector("#currentRoleIndicator") as HTMLDivElement;
    
    if (!roleIndicator) {
        roleIndicator = document.createElement("div");
        roleIndicator.id = "currentRoleIndicator";
        roleIndicator.classList.add("role-indicator");
        document.body.appendChild(roleIndicator);
    }

    const roleText = `👤 Você é: ${role}`;
    roleIndicator.innerHTML = `${roleText.split(':')[0]}: <span class="role-badge role-${role}">${role}</span>`;
    
    // ✅ ADICIONE ESTA LINHA - mostra no console também
    console.log(roleText);
}

export function checkPermission(action: 'criar' | 'editar' | 'apagar' | 'atribuir'): boolean {
    const role = getCurrentUserRole();

    switch (action) {
        case 'criar':
            return canCreateTask(role);
        case 'editar':
            return canEditTask(role);
        case 'apagar':
            return canDeleteTask(role);
        case 'atribuir':
            return canAssignTask(role);
        default:
            return false;
    }
}