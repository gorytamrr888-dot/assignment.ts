import { User } from "./User";
import { Admin } from "./Admin";
import { Note } from "./Note";
import { NoteBook } from "./NoteBook";
import { Storage } from "./Storage";

const user1 = new User(
    1, "Joury", "joury@gmail.com",
    "12345", "01117522804", 22
);

const notebook1 = new NoteBook();

const note1 = new Note(
    1, "My Notes", "This is my first note", user1
);

notebook1.addNote(note1);

user1.addNotebook(notebook1);

console.log(note1.preview());

user1.displayInfo();

const admin1 = new Admin(
    2, "Admin", "admin@gmail.com",
    "12345", "01111111111", 30
);

admin1.manageNotes(notebook1);

const storage1 = new Storage<Note>();

storage1.addItem(note1);

console.log(storage1.getAllItems());