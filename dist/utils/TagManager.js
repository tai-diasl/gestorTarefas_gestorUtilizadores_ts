export class TagManager {
    constructor() {
        this.tags = new Map();
    }
    addTag(item, tag) {
        if (!this.tags.has(item)) {
            this.tags.set(item, []);
        }
        const itemTags = this.tags.get(item);
        if (!itemTags.includes(tag)) {
            itemTags.push(tag);
        }
    }
    removeTag(item, tag) {
        if (!this.tags.has(item)) {
            return;
        }
        const itemTags = this.tags.get(item);
        const filteredTags = itemTags.filter(t => t !== tag);
        this.tags.set(item, filteredTags);
    }
    getTags(item) {
        return this.tags.get(item) || [];
    }
}
