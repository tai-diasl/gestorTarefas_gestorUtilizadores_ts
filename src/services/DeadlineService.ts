export class DeadlineService {
  private deadlines: Map<number, Date> = new Map();

  setDeadline(taskId: number, date: Date): void {
    this.deadlines.set(taskId, date);
  }

  isExpired(taskId: number): boolean {
    const deadline = this.deadlines.get(taskId);
    
    if (!deadline) {
      return false;
    }

    const now = new Date();
    return now > deadline;
  }

  getExpiredTasks(): number[] {
    const expiredTaskIds: number[] = [];
    
    this.deadlines.forEach((deadline, taskId) => {
      if (this.isExpired(taskId)) {
        expiredTaskIds.push(taskId);
      }
    });

    return expiredTaskIds;
  }
}