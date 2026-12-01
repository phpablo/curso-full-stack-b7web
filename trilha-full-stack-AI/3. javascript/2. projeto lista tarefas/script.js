// Elementos que serão manipulados
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');

// Tarefas armazenadas em memória. Cada tarefa: { text: string, done: boolean }
const tasks = [];

// Redesenha a lista inteira a partir do array
function renderTasks() {
  list.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.classList.add('task');
    if (task.done) {
      li.classList.add('done'); // classe css que deixa o texto riscado
    }

    // Checkbox para marcar/desmarcar a tarefa como concluída
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => toggleTask(index));

    // textContent (e não innerHTML) evita que o texto vire HTML na página
    const text = document.createElement('span');
    text.classList.add('task-text');
    text.textContent = task.text;

    const label = document.createElement('label');
    label.append(checkbox, text);

    // Botão para deletar a tarefa
    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.classList.add('btn');
    deleteButton.textContent = 'Deletar';
    deleteButton.addEventListener('click', () => deleteTask(index));

    li.append(label, deleteButton);
    list.append(li);
  });
}

// Adiciona uma tarefa nova, sempre como não concluída
function addTask(text) {
  const textSanitized = text.trim();
  if (textSanitized.length === 0) {
    return;
  }

  tasks.push({ text: textSanitized, done: false });
  renderTasks();
}

// Inverte o estado de concluída da tarefa
function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
}

// Remove a tarefa do array
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  addTask(input.value);
  input.value = '';
  input.focus();
});
