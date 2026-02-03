export class TagManager<T> {
  private tags: Map<T, string[]>;

  constructor() {
    this.tags = new Map<T, string[]>();
  }

  addTag(item: T, tag: string): void {
    if (!this.tags.has(item)) {
      this.tags.set(item, []);
    }
    
    const itemTags = this.tags.get(item)!;
    
    if (!itemTags.includes(tag)) {
      itemTags.push(tag);
    }
  }

  removeTag(item: T, tag: string): void {
    if (!this.tags.has(item)) {
      return;
    }

    const itemTags = this.tags.get(item)!;
    const filteredTags = itemTags.filter(t => t !== tag);
    this.tags.set(item, filteredTags);
  }

  getTags(item: T): string[] {
    return this.tags.get(item) || [];
  }
}