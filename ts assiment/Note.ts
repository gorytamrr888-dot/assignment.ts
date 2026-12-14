import { User } from "./User";

export class Note {
    id: number;
    title: string;
    content: string;
    userId: number;
    author: User;

    constructor(id: number, title: string, content: string, author: User) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.author = author;
        this.userId = author.id;
    }

    preview(): string {
        return this.content.substring(0, 30) + "...";
    }
}