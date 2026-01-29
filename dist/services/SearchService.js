import { getAllTasks } from './taskService.js';
export class SearchService {
    searchByTitle(text) {
        const allTasks = getAllTasks();
        const searchText = text.toLowerCase();
        return allTasks.filter(task => task.title.toLowerCase().includes(searchText));
    }
    searchByUser(userId) {
        return [];
    }
    searchByStatus(status) {
        const allTasks = getAllTasks();
        return allTasks.filter(task => task.status === status);
    }
    globalSearch(query) {
        const searchText = query.toLowerCase();
        const allTasks = getAllTasks();
        const results = allTasks.filter(task => task.title.toLowerCase().includes(searchText) ||
            task.category.toLowerCase().includes(searchText) ||
            task.status.toLowerCase().includes(searchText));
        const uniqueResults = Array.from(new Set(results));
        return uniqueResults;
    }
}
