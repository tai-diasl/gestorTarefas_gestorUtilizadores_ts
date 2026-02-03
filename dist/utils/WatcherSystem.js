export class WatcherSystem {
    constructor() {
        this.watchers = new Map();
    }
    watch(target, user) {
        if (!this.watchers.has(target)) {
            this.watchers.set(target, []);
        }
        const targetWatchers = this.watchers.get(target);
        if (!targetWatchers.includes(user)) {
            targetWatchers.push(user);
        }
    }
    unwatch(target, user) {
        if (!this.watchers.has(target)) {
            return;
        }
        const targetWatchers = this.watchers.get(target);
        const filteredWatchers = targetWatchers.filter(w => w !== user);
        this.watchers.set(target, filteredWatchers);
    }
    getWatchers(target) {
        return this.watchers.get(target) || [];
    }
}
