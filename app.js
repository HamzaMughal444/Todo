const todoInput = document.querySelector("#todoInput")
const result = document.querySelector("#result")
const btnss = document.querySelector("#btnss")
const array = []

function addTodo(){
    if(todoInput.value == ""){
        alert("please Type Something.....")
        btnss.style.display = "none"
    }
    result.innerHTML = ""
    array.push(todoInput.value)
    for(let i = 0; i < array.length; i++){
        result.innerHTML += `<div>
        ${array[i]}
        <button id="btnss" onclick="deleteTodo(${i})">Delete</button>
        <button id="btnss" onclick="editTodo(${i})">Edit</button>
        </div>`
    }
    todoInput.value= ""
}

function deleteTodo(index){
        result.innerHTML = ""
    array.splice(index, 1)
    for(let i = 0; i < array.length; i++){
        result.innerHTML += `<div>
        ${array[i]}
        <button onclick="deleteTodo()">Delete</button>
                <button id="btnss" onclick="editTodo(${i})">Edit</button>

        </div>`
    }
}

function editTodo(index){
   
    const updateValue = prompt("Enter Updated Value")
        array.splice(index, 1 , updateValue)
            result.innerHTML = ""
    for(let i = 0; i < array.length; i++){
        result.innerHTML += `<div>
        ${array[i]}
        <button id="btnss" onclick="deleteTodo(${i})">Delete</button>
        <button onclick="editTodo()">Edit</button>

        </div>`
    }  
}