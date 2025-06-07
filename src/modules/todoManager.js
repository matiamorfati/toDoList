import {saveToStorage, removeItemFromStorage, loadFromStorage, loadIdFromStorage} from './storage.js';
import { differenceInDays, isPast, isFuture } from 'date-fns';

export const todoManager = ( function(){

    let managerTodoList = [];


    function addTodo(project, todo) {
        project.todoList.push(todo);
    }

    function removeTodo(project, todoId) {
       project.todoList = project.todoList.filter(todo => todo.id !== todoId);
    }

    function updateTodo(project, updatedTodo) {
        project.todoList = project.todoList.map(todo => todo.id === updatedTodo.id ? updatedTodo : todo);
    }

    function loadAllTodosFromProjects(projects) {

        managerTodoList = [];

            projects.forEach(project =>
                 project.todoList.forEach(todo=>
                    managerTodoList.push(todo)
                )
                );

    }

    function getCompletedTasks() {
        return managerTodoList.filter(todo=>
            todo.complete !== false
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

    return { addTodo, removeTodo, updateTodo, loadAllTodosFromProjects, getCompletedTasks, getHighPriorityTasks,
        getShortNoticeTasks
    };

});