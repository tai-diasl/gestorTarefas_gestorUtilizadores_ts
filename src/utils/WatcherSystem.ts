export class WatcherSystem<T, U> {
    private watchers: Map<T, U[]>;

  constructor() {
    this.watchers = new Map<T, U[]>();
  }

  watch(target: T, user: U): void {
    if (!this.watchers.has(target)) {
      this.watchers.set(target, []);
    }

    const targetWatchers = this.watchers.get(target)!;
    
    if (!targetWatchers.includes(user)) {
      targetWatchers.push(user);
    }
  }

  unwatch(target: T, user: U): void {
    if (!this.watchers.has(target)) {
      return;
    }

    const targetWatchers = this.watchers.get(target)!;
    const filteredWatchers = targetWatchers.filter(w => w !== user);
    this.watchers.set(target, filteredWatchers);
  }

  getWatchers(target: T): U[] {
    return this.watchers.get(target) || [];
  }
}