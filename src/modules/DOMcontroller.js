import {renderAddProjectForm, renderAddTodoForm, renderCurrentProject,
     renderEditProjectForm, renderEditTodoForm, renderList,
      renderListHeader, renderTodoList} from "./render.js";




export const DOMcontroller = (function(){

    const todoContainer = document.getElementById("todo-section-container");
    const projectContainer = document.getElementById("project-container");
    const projectListContainer = document.getElementById("list-container");
    const overlay = document.getElementById("overlay");
    let formWindow = null;

   let pm = null;
    let tm = null;

    function init(projectManager, todoManager){
         pm = projectManager;
         tm = todoManager;
         const projects = pm.getProjects();
         console.log(projects)
        setupEventListeners();
        if(projects.length !== 0){
        renderMainPage();
        }
    }

    function renderMainPage() {
        clearProjectSection();
        clearTodoList();
        renderProjectList(pm.getProjects());
        pm.updateCounters(pm.getCurrentProject());
        projectContainer.appendChild(renderCurrentProject(pm.getCurrentProject()));
        todoContainer.appendChild(renderTodoList(pm.getCurrentProject().todoList));
        
    }

    function clearProjectSection() {
        projectContainer.innerHTML = "";
    }

    function clearTodoList() {
        todoContainer.innerHTML = "";
        
    }

    function renderProjectList(list) {
        projectListContainer.innerHTML = "";
        renderList(list);
    }

    
    function closePopupForm() {
        overlay.classList.add("hidden");
        overlay.innerHTML = "";
        formWindow = "";
    }

    function openAddTodoPopupForm() {
        overlay.classList.remove("hidden");
        overlay.appendChild(renderAddTodoForm());
        formWindow = document.getElementById("form-window");
    }

    function openEditTodoPopupForm(todoId) {
        
        const todo = tm.getTodoById(pm.getCurrentProject(), todoId);
        overlay.classList.remove("hidden");
        overlay.appendChild(renderEditTodoForm(todo));
        formWindow = document.getElementById("form-window");
    }

    function openAddProjectPopupForm() {
        overlay.classList.remove("hidden");
        overlay.appendChild(renderAddProjectForm());
        formWindow = document.getElementById("form-window");
    }

    function openEditProjectPopupForm(project) {
        overlay.classList.remove("hidden");
        overlay.appendChild(renderEditProjectForm(project));
        formWindow = document.getElementById("form-window");
    }

    function setupEventListeners() {

        document.body.addEventListener('click', e => {
            const target = e.target;


            if(target.classList.contains('addTodoButton')) {
                openAddTodoPopupForm();
            }

               if(target.classList.contains('editTodoButton')) {
                const todoId = target.dataset.id;
                openEditTodoPopupForm(todoId,);
            }

               if(target.classList.contains('addProjectButton')) {
                openAddProjectPopupForm();
            }

               if(target.classList.contains('editProjectButton')) {
                
                openEditProjectPopupForm(pm.getCurrentProject());
            }

               if(target.classList.contains('lowerItem')) {

                  
                const listProjectId = target.dataset.id;
                const project = pm.findProjectById(listProjectId);
                renderCurrentProject(project);
                renderTodoList(project.todoList);
                pm.setCurrentProject(project);

                renderMainPage();
            }

            if(target.id === 'overlay') {
                closePopupForm();
            }

            
        });
    }


    return {init, closePopupForm, renderMainPage};

});


 

