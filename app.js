const todoInput = document.querySelector("#todoInput")
const result = document.querySelector("#result")
const array = []

function addTodo() {
  if (todoInput.value === "") {
    alert("Please type something")
    return
  }

  array.push(todoInput.value)
  renderTodo()
  todoInput.value = ""
}

function renderTodo() {
  result.innerHTML = ""

  array.forEach((item, index) => {
    result.innerHTML += `
      <div>
        <span>${item}</span>
        <div class="btn-group">
          <button onclick="deleteTodo(${index})">Delete</button>
          <button onclick="editTodo(${index})">Edit</button>
        </div>
      </div>
    `
  })
}

function deleteTodo(index) {
  array.splice(index, 1)
  renderTodo()
}

function editTodo(index) {
  const updateValue = prompt("Enter Updated Value", array[index])
  if (updateValue) {
    array[index] = updateValue
    renderTodo()
  }
}
