
import { differenceInDays, isPast, isFuture } from 'date-fns';

export const todoManager = ( function(){

    let managerTodoList = [];

    function getTodoById(project, todoId){
        return project.todoList.find(todo => todo.id === todoId || null);
    }

    function addTodo(project, todo) {
        project.todoList.push(todo);
    }

    function removeTodo(project, todoId) {
       project.todoList = project.todoList.filter(todo => todo.id !== todoId);
    }

    function updateTodo(project, updatedTodo) {
        project.todoList = project.todoList.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo);
    }

    function toggleComplete(todo) {
        todo.complete = !todo.complete;
    }

    function loadAllTodosFromProjects(projects) {

        managerTodoList = [];

            projects.forEach(project =>
                 project.todoList.forEach(todo=>
                    managerTodoList.push(todo)
                )
                );

    }

   

    function getHighPriorityTasks() {
        return managerTodoList.filter(todo=>
            todo.priority === 'high'
        );
    }

    function getShortNoticeTasks() {
        return managerTodoList.filter(todo=>
            differenceInDays(todo.dueDate, new Date()) <= 30 && isFuture(todo.dueDate) ||
             isPast(todo.dueDate)
        );
    }



    return { addTodo, removeTodo, updateTodo, loadAllTodosFromProjects, getHighPriorityTasks,
        getShortNoticeTasks, getTodoById, toggleComplete,
    };

});