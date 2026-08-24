const cl = console.log;

const form = document.getElementById("form");
const todoContainer = document.getElementById("todoContainer");
const searchTodo = document.getElementById("searchTodo");
const todo = document.getElementById("todo");
const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");

// Database

let todoArr = [
  {
    id: "todo101",
    todoItem: "Learn JavaScript",
  },
  {
    id: "todo102",
    todoItem: "Complete Todo CRUD",
  },
  {
    id: "todo103",
    todoItem: "Practice CSS",
  },
  {
    id: "todo104",
    todoItem: "Learn Angular",
  },
  {
    id: "todo105",
    todoItem: "Go to Gym",
  },
];

// Functions

// showOnUI

function showOnUI(arr) {
  let result = "";

  arr.forEach((ele) => {
    result += `   <li class="list-group-item d-flex justify-content-between align-items-center" id="${ele.id}">
                                <strong>${ele.todoItem}</strong>
                                <div>
                                    <i onclick="editTodo(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                    <i onclick="removeTodo(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                                </div>
                            </li>`;
  });

  todoContainer.innerHTML = result;
}

showOnUI(todoArr);

// Search Todo

function onSearch(event) {
  let value = event.target.value.toLowerCase();

  let searchedResult = todoArr.filter((ele) =>
    ele.todoItem.toLowerCase().includes(value),
  );

  showOnUI(searchedResult);
}

// Create li

function createLi(newTodo) {
  let li = document.createElement("li");

  li.id = newTodo.id;

  li.className = `list-group-item d-flex justify-content-between align-items-center`;

  li.innerHTML = `
      <strong>${newTodo.todoItem}</strong>
                                <div>
                                    <i onclick="editTodo(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                    <i onclick="removeTodo(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                                </div>`;
  todoContainer.append(li);
}

// Edit todo

function editTodo(ele) {
  let editId = ele.closest("li").id;

  let editObj = todoArr.find((ele) => ele.id === editId);

  if (!editObj) return;

  todo.value = editObj.todoItem;

  submitBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  updateBtn.setAttribute("data-edit-id", editId);
}

// update todo

function onUpdateClick(event) {
  let updateId = event.target.dataset.editId;

  if (!todo.value.trim()) return;

  let updatedObj = {
    id: updateId,
    todoItem: todo.value.trim(),
  };

  let getIndex = todoArr.findIndex((ele) => ele.id === updateId);
  if (getIndex === -1) return;
  updateBtn.removeAttribute("data-edit-id");

  todoArr[getIndex] = updatedObj;

  document.getElementById(updateId).querySelector("strong").innerText =
    updatedObj.todoItem;

  Swal.fire({
    title: "Todo Updated!",
    text: "Todo has been updated successfully.",
    icon: "success",
    timer: 1500,
  });

  updateBtn.classList.add("d-none");
  submitBtn.classList.remove("d-none");

  form.reset();
}

// Removing todo

function removeTodo(ele) {
  let removeId = ele.closest("li").id;

  let getConfirmed = confirm("Are you sure, You want to delete this Todo?");

  if (getConfirmed) {
    let getIndex = todoArr.findIndex((ele) => ele.id === removeId);
    if (getIndex === -1) return;

    todoArr.splice(getIndex, 1);

    ele.closest("li").remove();

    Swal.fire({
      title: "Todo Removed!",
      text: "Todo has been removed successfully.",
      icon: "success",
      timer: 1500,
    });
  }
}

function onTodoAdd(event) {
  event.preventDefault();

  if (!todo.value.trim()) return;

  let newTodo = {
    id: crypto.randomUUID(),
    todoItem: todo.value.trim(),
  };

  todoArr.push(newTodo);

  Swal.fire({
    title: "Todo Created!",
    text: "Todo has been created successfully.",
    icon: "success",
    timer: 1500,
  });

  createLi(newTodo);
  form.reset();
}

searchTodo.addEventListener("input", onSearch);
form.addEventListener("submit", onTodoAdd);
updateBtn.addEventListener("click", onUpdateClick);
