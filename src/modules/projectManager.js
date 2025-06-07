    
    import {saveToStorage, removeItemFromStorage, loadFromStorage, loadIdFromStorage} from './storage.js';

    

    export const projectManager = ( function(){

    const projectStorageKey = 'project_key';
    const selectProjectIdStorageKey = 'selected_project_key';
    
    const menuListStorageKey = 'menu_list_key';

    let projects = loadFromStorage(projectStorageKey) || [];
    const selectedProjectId = loadIdFromStorage(selectProjectIdStorageKey);

        function addProject(project) {
            projects.push(project);
            saveToStorage(projectStorageKey, projects);
        }

        function removeProjectById(id) {
            projects = projects.filter(project => project.id !== id);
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
        }

        function clearProjects() {
            projects = [];
            removeItemFromStorage(projectStorageKey);
        }


        return {
            addProject, removeProjectById, getProjects, updateProject, clearProjects
        };
    });