    
    import {saveToStorage, removeItemFromStorage, loadFromStorage, loadIdFromStorage} from './storage.js';

    

    export const projectManager = ( function(){

    const projectStorageKey = 'project_key';
    const selectProjectIdStorageKey = 'selected_project_key';
    
    const menuListStorageKey = 'menu_list_key';

    let projects = loadFromStorage(projectStorageKey) || [];
    let selectedProject = loadFromStorage(selectProjectIdStorageKey) || undefined;

        function addProject(project) {
            projects.push(project);
            saveToStorage(projectStorageKey, projects);
            setCurrentProject(project);
        }

        function removeProjectById(id) {
            projects = projects.filter(project => project.id !== id);
            removeItemFromStorage(projectStorageKey);
            saveToStorage(projectStorageKey, projects);
        }

        function getProjects(){
            return [...projects];
        }

        function updateProject(updatedProject) {

         projects = projects.map(project => 
                project.id === updatedProject.id ? updatedProject : project
            )
            saveToStorage(projectStorageKey, projects);

            setCurrentProject(updatedProject);
        }

        function clearProjects() {
            projects = [];
            removeItemFromStorage(projectStorageKey);
            selectedProject = undefined;
            removeItemFromStorage(selectProjectIdStorageKey);
        }

        function findProjectById(id) {
        return projects.find(project => project.id === id);
        }

        function getCurrentProject() {
            return selectedProject;
        }

        function setCurrentProject(project) {
            removeItemFromStorage(selectProjectIdStorageKey);
            saveToStorage(selectProjectIdStorageKey, project);
            selectedProject = project;
        }

        function updateCounters(project) {
            getCompletedTasks(project);
            getNotCompletedTasks(project);
        }

            function getCompletedTasks(project) {
                    let completed = project.todoList.filter(todo=>
                        todo.complete !== false
                    );
                    let i = 0;
                    while(completed.shift()) i++;
                    project.countNotCompletedTodos = i;
                }
            
                function getNotCompletedTasks(project) {
                    let notCompleted = project.todoList.filter(todo =>
                        todo.complete === false
                    )
                    let i = 0;
                    while(notCompleted.shift()) i++;
                    project.countCompletedTodos = i;
                }

        return {
            addProject, removeProjectById, getProjects,
             updateProject, clearProjects, findProjectById, 
             getCurrentProject, setCurrentProject, updateCounters
        };
    });