const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

button.addEventListener("click", () => {

const task = input.value;

if(task === "") return;

const li = document.createElement("li");

li.innerHTML = `
${task}
<button class="delete">X</button>
`;

list.appendChild(li);

input.value = "";

li.querySelector(".delete").addEventListener("click", () => {
li.remove();
});

});