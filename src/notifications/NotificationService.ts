export class NotificationService {
    
  // Notifica um usuário específico
  notifyUser(userId: number, message: string): void {
    const timestamp = new Date().toLocaleTimeString('pt-PT');
    console.log(`[${timestamp}] Notificação para usuário #${userId}: ${message}`);
}

  // Notifica um grupo de usuários
  notifyGroup(userIds: number[], message: string): void {
    const timestamp = new Date().toLocaleTimeString('pt-PT');
    console.log(`[${timestamp}] Notificação em grupo para ${userIds.length} usuário(s):`);
    
    userIds.forEach(userId => {
        console.log(`   → Usuário #${userId}: ${message}`);
    });
  }

  // Notifica todos os administradores
  notifyAdmins(message: string): void {
    const timestamp = new Date().toLocaleTimeString('pt-PT');
    console.log(`[${timestamp}] NOTIFICAÇÃO PARA ADMINS: ${message}`);
  }
}