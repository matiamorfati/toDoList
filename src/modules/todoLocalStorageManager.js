



export const todoLocalStorageManager = (function(){

    let pm = null;
    let tm = null;


function init(projectManager, todoManager){
         pm = projectManager;
         tm = todoManager;
    }

function addTodoAndSave(project, todo) {
    tm.addTodo(project, todo);
    pm.updateProject(project);
    /* tm.loadAllTodosFromProjects(pm.getProjects());
    updateMenuLists(menuListCompleted, menuListPriority, menuListShortNotice);
 */
}

function editTodoAndSave(project, todo){
    tm.updateTodo(project, todo);
    pm.updateProject(project);
   /*  tm.loadAllTodosFromProjects(pm.getProjects());
    updateMenuLists(menuListCompleted, menuListPriority, menuListShortNotice);
 */
}

function removeTodoAndSave(project, todo){
    tm.removeTodo(project, todo.id);
    pm.updateProject(project);
   /*  tm.loadAllTodosFromProjects(pm.getProjects());
    updateMenuLists(menuListCompleted, menuListPriority, menuListShortNotice); */
}

/* function updateMenuLists(menuListCompleted, menuListPriority, menuListShortNotice) {
    menuListCompleted = tm.getCompletedTasks();
    menuListPriority = tm.getHighPriorityTasks();
    menuListShortNotice = tm.getShortNoticeTasks();
} */


return {init, addTodoAndSave, removeTodoAndSave, editTodoAndSave}

});


