

function renderList(projects){

    const projectList = document.getElementById("list-container");

    projectList.innerHTML = '';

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

function renderListHeader(title, description) {
    const header = document.createElement("div");
    header.classList.add("projectSection");

    header.innerHTML = `
        <div class="projectHeader">
            <h2 class="projectName">${title}</h2>
        </div>
        <div class="dueDate">-</div>
        <div class="projectDescription">${description}</div>
    `;

    return header;
}

function renderTodoList(todoList) {
   
    const todosContainer = document.createElement("div");
    todosContainer.classList.add("todoSection");
    todosContainer.id = "todo-container";

    todoList.forEach(todo => {
        const todoCard = document.createElement("li");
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
        `;

        todosContainer.appendChild(todoCard);
    })

    return todosContainer;
}

function renderAddTodoForm() {
    const formWindow = document.createElement('div');
    formWindow.classList.add('formWindow');

    formWindow.innerHTML = `
        <h2 class="formHeader">Add a todo</h2>
        <form class="formContainer">
            <div class="formGroup">
                <label for="name">Name</label>
                <input type="text" id="name" name="name" required>
            </div>
            <div class="formGroup">
                <label for="description">Description</label>
                <textarea id="description" name="description" rows="3" required></textarea>
            </div>
            <div class="formGroup">
                <label for="dueDate">Due date</label>
                <input type="date" id="dueDate" name="dueDate" min="" required>
            </div>
            <div class="formGroup">
                <label for="priority">Priority</label>
                <select name="priority" id="priority" required>
                    <option value="">Select priority</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>
            <button class="addTodoButton" id="submitAddTodoButton" type="submit">+Add Todo</button>
        </form>
    `;

    const dueDateInput = formWindow.querySelector('#dueDate');
    const today = new Date().toISOString().split('T')[0];
    dueDateInput.min = today;

    return formWindow;
}

function renderAddProjectForm() {
    const formWindow = document.createElement('div');
    formWindow.classList.add('formWindow');

    formWindow.innerHTML = `
        <h2 class="formHeader">Add a project</h2>
        <form class="formContainer">
            <div class="formGroup">
                <label for="name">Project name</label>
                <input type="text" id="name" name="name" required>
            </div>
            <div class="formGroup">
                <label for="description">Description</label>
                <textarea id="description" name="description" rows="3" required></textarea>
            </div>
            <div class="formGroup">
                <label for="dueDate">Due date</label>
                <input type="date" id="dueDate" name="dueDate" min="" required>
            </div>
            <button class="addProjectButton" id="submit-button" type="submit">+Add Project</button>
        </form>
    `;

    const dueDateInput = formWindow.querySelector('#dueDate');
    const today = new Date().toISOString().split('T')[0];
    dueDateInput.min = today;

    return formWindow;
}


function renderEditTodoForm(data) {
    // data = { name, description, dueDate, priority }
    const formWindow = document.createElement('div');
    formWindow.classList.add('formWindow');

    formWindow.innerHTML = `
        <h2 class="formHeader">Edit todo</h2>
        <form class="formContainer">
            <div class="formGroup">
                <label for="name">Name</label>
                <input type="text" id="name" name="name" value="${data.name || ''}" required>
            </div>
            <div class="formGroup">
                <label for="description">Description</label>
                <textarea id="description" name="description" rows="3" required>${data.description || ''}</textarea>
            </div>
            <div class="formGroup">
                <label for="dueDate">Due date</label>
                <input type="date" id="dueDate" name="dueDate" min="" value="${data.dueDate ? data.dueDate.split('T')[0] : ''}" required>
            </div>
            <div class="formGroup">
                <label for="priority">Priority</label>
                <select name="priority" id="priority" required>
                    <option value="">Select priority</option>
                    <option value="low" ${data.priority === 'low' ? 'selected' : ''}>Low</option>
                    <option value="medium" ${data.priority === 'medium' ? 'selected' : ''}>Medium</option>
                    <option value="high" ${data.priority === 'high' ? 'selected' : ''}>High</option>
                </select>
            </div>
            <button class="addProjectButton" id="submit-button" type="submit">Save Changes</button>
            <button class="removeTodoButton" id="remove-button" type="button">Remove Todo</button>
        </form>
    `;

    const dueDateInput = formWindow.querySelector('#dueDate');
    const today = new Date().toISOString().split('T')[0];
    dueDateInput.min = today;

    return formWindow;
}


function renderEditProjectForm(data) {
    // data = { name, description, dueDate }
    const formWindow = document.createElement('div');
    formWindow.classList.add('formWindow');

    formWindow.innerHTML = `
        <h2 class="formHeader">Edit project</h2>
        <form class="formContainer">
            <div class="formGroup">
                <label for="name">Project name</label>
                <input type="text" id="name" name="name" value="${data.name || ''}" required>
            </div>
            <div class="formGroup">
                <label for="description">Description</label>
                <textarea id="description" name="description" rows="3" required>${data.description || ''}</textarea>
            </div>
            <div class="formGroup">
                <label for="dueDate">Due date</label>
                <input type="date" id="dueDate" name="dueDate" min="" value="${data.dueDate ? data.dueDate.split('T')[0] : ''}" required>
            </div>
            <button class="addProjectButton" id="submit-button" type="submit">Save Changes</button>
            <button class="removeTodoButton" id="remove-button" type="button">Remove Project</button>
        </form>
    `;

    const dueDateInput = formWindow.querySelector('#dueDate');
    const today = new Date().toISOString().split('T')[0];
    dueDateInput.min = today;

    return formWindow;
}
