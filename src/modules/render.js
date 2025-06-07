

function renderList(projects){

    const projectList = document.getElementById("list-container");

    projectList = '';

    projects.forEach(project => {
        const li = document.createElement("li");
        li.textContent = project.name;
        li.classList.add("lowerItem");
        li.dataset.id = project.id;
        projectList.appendChild(li);
    })

}

function renderCurrentProject(project){

    const projectInfoContainer = document.createElement("div");
    projectInfoContainer.classList.add("projectSection");
    projectInfoContainer.id = "project-container";

    projectInfoContainer.innerHTML = `
                <div class="projectHeader">
                    <h2 class="projectName"> ${project.name}</h2>
                    <div class="taskCountContainer">
                        <div class="todoCount">${project.countNotCompletedTodos} tasks remaining</div>
                        <div class="todoCount">${project.countCompletedTodos} tasks completed</div>
                    </div>
                </div>
                <div class="dueDate">${formatDueDate(project.dueDate)}</div>
                <div class="projectDescription">${project.description}</div>
                <div class="buttonProjectSection">
                    <button class="editProjectButton" data-id= "${project.id}">Edit</button>
                    <button class="addTodoButton" data-id= "${project.id}">+Add Todo</button>
                </div>
                `;

        return projectInfoContainer;


}

function renderCurrentList() {

}

function renderTodoList(list) {
   
    const todosContainer = document.createElement("div");
    todosContainer.classList.add("todoSection");
    todosContainer.id = "tood-container";

    list.forEach(todo => {
        const todoCard = document.createElement("div");
        todoCard.classList.add("todoCard");
        todoCard.dataset.id = todo.id;

        todoCard.innerHTML = `
                    <div class="todoHeader">
                        <div class="taskName">${todo.name}</div>
                        <div class="taskPriority">${todo.priority}</div>
                    </div>
                    
                    <div class="taskDueDate">${formatDueDate(todo.dueDate)}</div>
                    <div class="taskDescription">${todo.description}</div>
                    <div class="lowerCard">
                        <button class="complete" data-id="${todo.id}">${todo.complete}</button>
                        <button class="editTodoButton" data-id="${todo.id}">Edit</button>
                    </div> 
        `
    })
}

function renderAddTodoForm() {

}

function renderAddListForm() {

}

function renderEditTodoForm() {
    
}

function renderEditListForm() {
    
}