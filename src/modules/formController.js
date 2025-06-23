import { todoLocalStorageManager } from "./todoLocalStorageManager";
import { Project } from './project';
import { Todo } from './todo.js';
import{closePopupForm, renderMainPage} from "./render.js";

export const formController = (function(){

    let pm = null;
    let tm = null;
    let tLSM = null;
    let DOMc = null;


    function init(projectManager, todoManager, todoLocalStorageManager, DOMcontroller){
         pm = projectManager;
         tm = todoManager;
         tLSM = todoLocalStorageManager;
         DOMc = DOMcontroller;
        setupEventListeners();
    }

    function setupEventListeners() {
        document.body.addEventListener('submit', e =>{

            e.preventDefault();

            const target = e.target;
            const formData = new FormData(target);
            const todoId = target.dataset.id;
            const data = Object.fromEntries(formData.entries());

            if(target.id === "add-todo-form") {
                handleAddTodoForm(data);
               DOMc.closePopupForm();
               DOMc.renderMainPage();
            }

            if(target.id === "add-project-form") {
                handleAddProjectForm(data);
               DOMc.closePopupForm();
               DOMc.renderMainPage();
            }

            if(target.id === "edit-todo-form") {
                handleEditTodoForm(data, todoId);
               DOMc.closePopupForm();
               DOMc.renderMainPage();
            }

            if(target.id === "edit-project-form") {
                handleEditProjectForm(data);
               DOMc.closePopupForm();
               DOMc.renderMainPage();
            }



        })

        document.body.addEventListener("click", e =>{
            const target = e.target;
            


            if(target.id === "remove-todo-button") {
                const form = target.closest("form");
                const todoId = form.dataset.id;
                const todo = tm.getTodoById(pm.getCurrentProject(), todoId);

                handleRemoveTodo(todo);
               DOMc.closePopupForm();
               DOMc.renderMainPage();
            }

              if(target.id === "remove-project-button") {
              
                handleRemoveProject();

               DOMc.closePopupForm();
               DOMc.renderMainPage();
            }

            if(target.classList.contains("complete")) {
                console.log("action")
                const todoId = target.id;
                const todo = tm.getTodoById(pm.getCurrentProject(), todoId);
                tm.toggleComplete(todo);
                DOMc.renderMainPage();
                console.log(todo.complete)
                tLSM.editTodoAndSave(pm.getCurrentProject(), todo);
            }
        })

    }

    function handleAddTodoForm(form) {
        const newTodo = new Todo(form.name, form.description, form.dueDate, form.priority);
        tLSM.addTodoAndSave(pm.getCurrentProject(), newTodo);
    }

    function handleAddProjectForm(form) {

        const newProject = new Project(form.name, form.description, form.dueDate);
        pm.addProject(newProject);
    }

    function handleEditTodoForm(form, todoId) {
        const todo = tm.getTodoById(pm.getCurrentProject(), )
        const editedTodo = new Todo(
            form.name,
            form.description,
            form.dueDate,
            form.priority,
            todoId
            );

        tLSM.editTodoAndSave(pm.getCurrentProject(), editedTodo);
        console.log(editedTodo)
    }

    function handleEditProjectForm(form) {
        

        const editedProject = new Project(
            form.name,
            form.description,
            form.dueDate,
            [...pm.getCurrentProject().todoList],
            pm.getCurrentProject().id,
            pm.getCurrentProject().countCompletedTodos,
            pm.getCurrentProject().countNotCompletedTodos
            
        )
        

        pm.updateProject(editedProject);
        
       
    }

    function handleRemoveProject() {
        pm.removeProjectById(pm.getCurrentProject().id);
        pm.setCurrentProject(pm.getProjects()[0]);     
    }

    function handleRemoveTodo(todo) {
        tLSM.removeTodoAndSave(pm.getCurrentProject(), todo);
    }

    return {init};
    


});