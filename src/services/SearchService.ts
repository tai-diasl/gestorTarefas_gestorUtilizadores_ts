import { TaskClass } from '../models/task.js';
import { getAllTasks } from './taskService.js';
import { TaskStatus } from '../tasks/TaskStatus.js';

export class SearchService {
    
  searchByTitle(text: string): TaskClass[] {
    const allTasks = getAllTasks();
    const searchText = text.toLowerCase();
    
    return allTasks.filter(task => 
      task.title.toLowerCase().includes(searchText)
    );
  }

  searchByUser(userId: number): TaskClass[] {
    return [];
  }

  searchByStatus(status: TaskStatus): TaskClass[] {
    const allTasks = getAllTasks();
    
    return allTasks.filter(task => 
      task.status === status
    );
  }

  globalSearch(query: string): TaskClass[] {
    const searchText = query.toLowerCase();
    const allTasks = getAllTasks();
    
    const results = allTasks.filter(task => 
      task.title.toLowerCase().includes(searchText) ||
      task.category.toLowerCase().includes(searchText) ||
      task.status.toLowerCase().includes(searchText)
    );
    const uniqueResults = Array.from(new Set(results));
    return uniqueResults;
  }
}