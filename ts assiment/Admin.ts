import { User } from "./User";
import { NoteBook } from "./NoteBook";

export class Admin extends User {

    manageNotes(notebook: NoteBook): void {
        console.log("Admin is managing notes");
        console.log(notebook.getNotes());
    }
}