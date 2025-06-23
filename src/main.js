import './styles.css';
import { isFuture } from 'date-fns';
import { Project } from './modules/project';
import { Todo } from './modules/todo.js';
import { projectManager } from './modules/projectManager.js';
import { todoManager } from './modules/todoManager.js';
import { saveToStorage, removeItemFromStorage, loadFromStorage } from './modules/storage.js';
import icon from './assets/honeycomb-svgrepo-com.svg';
import { todoLocalStorageManager } from './modules/todoLocalStorageManager.js';
import { DOMcontroller } from './modules/DOMcontroller.js';
import { formController } from './modules/formController.js';

const img = document.getElementById("icon");
img.src = icon;



const pm = projectManager();
const tm = todoManager();
const tLSM = todoLocalStorageManager();

let menuListCompleted = [];
let menuListPriority = [];
let menuListShortNotice = [];

const DOMc = DOMcontroller();
DOMc.init(pm, tm);
tLSM.init(pm, tm);
formController().init(pm, tm, tLSM, DOMc);

console.log(pm.getCurrentProject().todoList);





/* tm.loadAllTodosFromProjects(pm.getProjects());
updateMenuLists(menuListCompleted, menuListPriority, menuListShortNotice); */

