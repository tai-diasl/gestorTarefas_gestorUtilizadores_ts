import { BaseEntity } from './BaseEntity.js';
import { UserRole } from '../security/UserRole.js';
export class UserClass extends BaseEntity {
    constructor(id, name, email, role = UserRole.MEMBER, active = true) {
        super(id);
        if (!name || name.trim().length === 0) {
            throw new Error('Nome não pode estar vazio');
        }
        if (!this.isValidEmail(email)) {
            throw new Error('Email inválido');
        }
        this._name = name.trim();
        this._email = email.trim().toLowerCase();
        this._active = active;
        this._role = role;
    }
    get name() {
        return this._name;
    }
    get email() {
        return this._email;
    }
    get active() {
        return this._active;
    }
    get role() {
        return this._role;
    }
    set name(newName) {
        if (!newName || newName.trim().length === 0) {
            throw new Error('Nome não pode estar vazio');
        }
        if (newName.trim().length < 3) {
            throw new Error('Nome deve ter pelo menos 3 caracteres');
        }
        this._name = newName.trim();
    }
    set email(newEmail) {
        if (!this.isValidEmail(newEmail)) {
            throw new Error('Email inválido');
        }
        this._email = newEmail.trim().toLowerCase();
    }
    set role(newRole) {
        this._role = newRole;
    }
    isValidEmail(email) {
        if (!email || email.trim().length === 0) {
            return false;
        }
        // Regex simples para validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    }
    isActive() {
        return this._active;
    }
    toggleActive() {
        this._active = !this._active;
    }
    getRole() {
        return this._role;
    }
    setRole(newRole) {
        this._role = newRole;
    }
    getUserInfo() {
        return `${this._name} (${this._email}) - ${this._role} - ${this._active ? 'Ativo' : 'Inativo'}`;
    }
}
