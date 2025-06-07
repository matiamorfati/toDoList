import { isFuture, isPast } from 'date-fns';

export class Project {
    constructor( name, description, dueDate ) {
        this.name = name;
        this.todoList = [];
        this.description = description;
        this.dueDate = isFuture(new Date(dueDate)) ? new Date(dueDate) : null;
        this.id = crypto.randomUUID();
        this.countCompletedTodos = 0;
        this.countNotCompletedTodos = 0;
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

    addTodo(todo) { 
        this.todoList.push(todo);
    }

    todoCountChecker() {
        this.countNotCompletedTodos = this.todoList.filter(todo => todo.complete === true).length;
        this.countCompletedTodos = this.todoList.filter(todo => todo.complete === false).length;
    }

    removeTodo(todo) {
        if(!todo || !todo.id) return;
        this.todoList = this.todoList.filter(item => item.id !== todo.id);
    }

    editValues(name, description, dueDate) {
        this.name = name ?? this.name;
        this.description = description ?? this.description;
        this.dueDate = dueDate ?? this.dueDate;
    }
}
