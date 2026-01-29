import { UserClass } from '../models/index.js';
import { UserRole } from '../security/UserRole.js';

const users: UserClass[] = [];

export function addUser(user: UserClass): void {
    const emailExists = users.some(u => u.email === user.email);
    
    if (emailExists) {
        throw new Error('Email já cadastrado no sistema');
    }

    users.push(user);
}

export function removeUser(id: number): void {
    const index = users.findIndex(u => u.getId() === id);
    if (index !== -1) {
        users.splice(index, 1);
    } else {
        throw new Error('Utilizador não encontrado');
    }
}

export function getActiveUsers(): UserClass[] {
    return users.filter(u => u.isActive());
}

export function getAllUsers(): UserClass[] {
    return [...users];
}

export function toggleUserStatus(id: number): void {
    const user = users.find(u => u.getId() === id);
    
    if (!user) {
        throw new Error('Utilizador não encontrado');
    }
    
    user.toggleActive();
}

export function updateUserEmail(id: number, newEmail: string): void {
    const user = users.find(u => u.getId() === id);
    
    if (!user) {
        throw new Error('Utilizador não encontrado');
    }

    const emailExists = users.some(u => u.getId() !== id && u.email === newEmail);
    
    if (emailExists) {
        throw new Error('Email já está em uso por outro utilizador');
    }

    user.email = newEmail;
}

export function updateUserName(id: number, newName: string): void {
    const user = users.find(u => u.getId() === id);
    
    if (!user) {
        throw new Error('Utilizador não encontrado');
    }

    user.name = newName;
}

export function updateUserRole(id: number, newRole: UserRole): void {
    const user = users.find(u => u.getId() === id);
    
    if (!user) {
        throw new Error('Utilizador não encontrado');
    }

    user.setRole(newRole);
}

export function getUserById(id: number): UserClass | undefined {
    return users.find(u => u.getId() === id);
}

export function loadInitialUsers(): void {
    const fakeUsers = [
        { id: 1, name: "Tereza Dias", email: "terezadias@email.com", role: UserRole.ADMIN, active: true },
        { id: 2, name: "Cíntia Dias", email: "cintiadias@email.com", role: UserRole.MANAGER, active: true },
        { id: 3, name: "Ottolino Dias", email: "ottolino@email.com", role: UserRole.MEMBER, active: true }
    ];

    fakeUsers.forEach(u => {
        try {
            users.push(new UserClass(u.id, u.name, u.email, u.role, u.active));
        } catch (error) {
            console.error(`Erro ao carregar utilizador ${u.name}:`, error);
        }
    });
}