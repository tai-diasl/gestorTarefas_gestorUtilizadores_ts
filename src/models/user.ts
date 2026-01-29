import { BaseEntity } from './BaseEntity.js';
import { UserRole } from '../security/UserRole.js';

export interface IUser {
    name: string;
    email: string;
    active: boolean;
    role: UserRole;
}

export class UserClass extends BaseEntity implements IUser {
    private _name: string;
    private _email: string;
    private _active: boolean;
    private _role: UserRole;

    constructor(
        id: number,
        name: string,
        email: string,
        role: UserRole = UserRole.MEMBER,
        active: boolean = true
    ) {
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

    get name(): string {
        return this._name;
    }

    get email(): string {
        return this._email;
    }

    get active(): boolean {
        return this._active;
    }

    get role(): UserRole {
        return this._role;
    }

    set name(newName: string) {
        if (!newName || newName.trim().length === 0) {
            throw new Error('Nome não pode estar vazio');
        }

        if (newName.trim().length < 3) {
            throw new Error('Nome deve ter pelo menos 3 caracteres');
        }

        this._name = newName.trim();
    }

    set email(newEmail: string) {
        if (!this.isValidEmail(newEmail)) {
            throw new Error('Email inválido');
        }

        this._email = newEmail.trim().toLowerCase();
    }

    set role(newRole: UserRole) {
        this._role = newRole;
    }

    private isValidEmail(email: string): boolean {
        if (!email || email.trim().length === 0) {
            return false;
        }

        // Regex simples para validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    }

    isActive(): boolean {
        return this._active;
    }

    toggleActive(): void {
        this._active = !this._active;
    }

    getRole(): UserRole {
        return this._role;
    }

    setRole(newRole: UserRole): void {
        this._role = newRole;
    }

    getUserInfo(): string {
        return `${this._name} (${this._email}) - ${this._role} - ${this._active ? 'Ativo' : 'Inativo'}`;
    }
}