let tasks = []; 

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = ''; 

    if (tasks.length === 0) {
        
        const emptyMessage = document.createElement('li');
        emptyMessage.textContent = 'No tasks available';
        taskList.appendChild(emptyMessage);
    } else {
        
        tasks.forEach((task, index) => {
            const li = document.createElement('li');
            li.textContent = task.text;
            if (task.completed) li.classList.add('completed'); 

            li.onclick = function() {
                task.completed = !task.completed; 
                renderTasks();
            };

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'X';
            deleteBtn.onclick = function() {
                tasks.splice(index, 1);
                renderTasks(); 
            };
            
            li.appendChild(deleteBtn);
            taskList.appendChild(li);
        });
    }
}

document.getElementById('addButton').addEventListener('click', function() {
    const taskInput = document.getElementById('taskInput').value;
    if (taskInput.trim()) {
        tasks.push({ text: taskInput, completed: false });
        renderTasks(); 
    }
    document.getElementById('taskInput').value = ''; // Clear input field
});
/*1. How does your application manage state?

The app uses an array called tasks to store each task's text and completion status. The state is updated when tasks are added, completed, or deleted, and the UI is refreshed using renderTasks().

2. Why is renderTasks() necessary after updating the array?

renderTasks() is needed to update the UI so it matches the latest changes in the tasks array (e.g., adding, deleting, or completing tasks).

3. What is event delegation and why is it efficient?

Event delegation means adding one listener to a parent element (like <ul>) instead of each task. It’s efficient because it saves memory, simplifies code, and works for dynamically added tasks.

4. What happens if you manipulate the DOM but not the state?

If the DOM is changed without updating the state, the UI and data get out of sync, causing bugs when interacting with tasks or refreshing the page.*/