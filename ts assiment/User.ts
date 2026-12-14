import { NoteBook } from "./NoteBook";

export class User {
    public id: number;
    public name: string;
    public email: string;
    private password: string;
    protected phone: string;
    private age: number;

    public notebooks: NoteBook[] = [];

    constructor(id: number, name: string, email: string,
                password: string, phone: string, age: number) {

        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;

        if (age >= 18 && age <= 60) {
            this.age = age;
        } else {
            throw new Error("Age must be between 18 and 60");
        }
    }

    displayInfo(): void {
        console.log(this.id, this.name, this.email, this.phone, this.age);
    }

    addNotebook(notebook: NoteBook): void {
        this.notebooks.push(notebook);
    }
}