import { isFuture, isPast } from 'date-fns';

export class Todo {
    constructor( name, description = "", dueDate = null, priority ){
        this.name = name;
        this.description = description;
        this.dueDate = isFuture(new Date(dueDate)) ? new Date(dueDate) : null;
        this.priority = ["low", "medium", "high"].includes(priority) ? priority : "low";
        this.complete = false;
        this.id = crypto.randomUUID();
    }

    get dueDate() {
       return this._dueDate; 
    }

    set dueDate(value) {
        const parsedDate = new Date(value);
        if(isFuture(parsedDate)){
            this._dueDate = new Date(value);
        } else {
            console.error("due date must be a future data");
        }
    }

    get priority() {
        return this._priority;
    }

    set priority(value){
        const validPriorities = [ "low", "medium", "high" ];
        if(validPriorities.includes(value)) {
            this._priority = value;
        } else {
            console.error("invalid priority value");
        }
    }

    isOverDue() {
    return isPast(this.dueDate);
    }

    toggleComplete() {
        this.complete = !this.complete;
    }

    updateValues({name, description, dueDate, priority}) {
        if (name !== undefined) this.name = name;
        if (description !== undefined) this.description = description;
        if (dueDate !== undefined) this.dueDate = dueDate;
        if (priority !== undefined) this.priority = priority;
    }
   
}