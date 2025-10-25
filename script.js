console.log('Student: Serikkali Beknur');
console.log('Group: SE-2425');
window.addEventListener('load', () => {
  alert('Hello, JavaScript World!');
});


document.getElementById('show-vars').addEventListener('click', () => {
  const name = 'Beknur';
  const age = 18;
  const isStudent = true;
  console.log('Variables demonstration:');
  console.log('Name (string):', name);
  console.log('Age (number):', age);
  console.log('Is student (boolean):', isStudent);
  const sum = age + 4;
  const product = age * 2;
  console.log('Arithmetic: age + 4 =', sum, '; age * 2 =', product);
  const greeting = 'Hello, ' + name + '! You are ' + age + ' years old.';
  console.log('Concatenation:', greeting);
});


document.getElementById('change-text').addEventListener('click', () => {
  const p = document.getElementById('para');
  p.textContent = 'The paragraph text was changed by JavaScript!';
});


const colorBox = document.getElementById('color-box');
document.getElementById('bg-change').addEventListener('click', () => {
  const colors = ['#ffdddd', '#ddffdd', '#ddddff', '#fff3cc'];
  const current = colorBox.dataset.colorIndex ? Number(colorBox.dataset.colorIndex) : 0;
  const next = (current + 1) % colors.length;
  colorBox.style.background = colors[next];
  colorBox.dataset.colorIndex = next;
});
document.getElementById('fs-change').addEventListener('click', () => {
  const fs = window.getComputedStyle(colorBox).fontSize;
  const size = parseFloat(fs);
  colorBox.style.fontSize = (size + 2) + 'px';
});


const itemsList = document.getElementById('items-list');
document.getElementById('add-item').addEventListener('click', () => {
  const li = document.createElement('li');
  const count = itemsList.children.length + 1;
  li.textContent = 'Item ' + count;
  itemsList.appendChild(li);
});
document.getElementById('remove-item').addEventListener('click', () => {
  if (itemsList.lastElementChild) {
    itemsList.removeChild(itemsList.lastElementChild);
  } else {
    alert('No items to remove.');
  }
});


const hoverBox = document.getElementById('hover-box');
hoverBox.addEventListener('mouseover', () => {
  hoverBox.style.background = '#ffdede';
});
hoverBox.addEventListener('mouseout', () => {
  hoverBox.style.background = '#efe';
});


const input = document.getElementById('text-input');
const live = document.getElementById('live-value');
input.addEventListener('keyup', (e) => {
  live.textContent = e.target.value;
});


const form = document.getElementById('sample-form');
const formError = document.getElementById('form-error');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  formError.textContent = '';
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const pwd = document.getElementById('password').value.trim();
  if (!name || !email || !pwd) {
    formError.textContent = 'Please fill in all fields before submitting.';
    return;
  }
  if (!email.includes('@')) {
    formError.textContent = 'Please enter a valid email.';
    return;
  }
  alert('Form submitted successfully.');
  form.reset();
});


const todoInput = document.getElementById('task-text');
const addTaskBtn = document.getElementById('add-task');
const todoList = document.getElementById('todo-list');

let tasks = [];

function renderTasks() {
  todoList.innerHTML = '';
  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    const text = document.createElement('span');
    text.textContent = task.text;
    if (task.done) text.classList.add('completed');
    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.style.marginLeft = '8px';
    del.addEventListener('click', () => {
      tasks.splice(idx, 1);
      renderTasks();
    });

    text.addEventListener('click', () => {
      task.done = !task.done;
      renderTasks();
    });

    li.appendChild(text);
    li.appendChild(del);
    todoList.appendChild(li);
  });
}

addTaskBtn.addEventListener('click', () => {
  const text = todoInput.value.trim();
  if (!text) {
    alert('Please enter a task.');
    return;
  }
  tasks.push({ text, done: false });
  todoInput.value = '';
  renderTasks();
});