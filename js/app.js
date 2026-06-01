
const tasks = [
  {
    id: 1,
    text: "pre-flight check",
    isCompleted: false,
    createdAt: "2026-05-28T10:00:00Z"},
  {
    id: 2,
    text: "in-flight check",
    isCompleted: false,
    createdAt: "2026-05-28T11:30:00Z"
  },
  {
    id: 3,
    text: "post-flight check",
    isCompleted: false,
    createdAt: "2026-05-28T11:30:00Z"
  }];



// 4. Function to render the list to HTML
function renderTasks() {
  listElement.innerHTML = ''; // Clear existing list

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.textContent = task.text;

    // Store the ID on the HTML element itself
    li.setAttribute('data-id', task.id);

    // Visual indicator
    li.style.textDecoration = task.isCompleted ? 'line-through' : 'none';
    li.style.cursor = 'pointer'; // Show that it's clickable

    if (task.isCompleted) {
      li.classList.add('completed');
    }

    listElement.appendChild(li);
  });
}

const listElement = document.getElementById('todo-list');

// Add a single click listener to the parent list
listElement.addEventListener('click', (event) => {
  // Check if the user clicked on an 'li' element
  if (event.target.tagName === 'LI') {
    const id = parseInt(event.target.getAttribute('data-id'));

    // Find the task in your array and toggle it
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.isCompleted = !task.isCompleted;
      renderTasks(); // Re-render to update the look
    }
  }
});

document.getElementById('submit-btn').addEventListener('click', async() => {
  const btn = event.target;
  const techName = document.getElementById('tech-name').value;
  const getStatus = (id) => {
    const task = tasks.find(t => t.id === id);
    return task ? (task.isCompleted ? "Done" : "Pending") : "N/A";
  };

  // 1. Disable the button and show "Submitting..."
  btn.disabled = true;
  btn.innerText = "Submitting...";
  btn.style.opacity = "0.6"; // Visual cue that it's inactive
  btn.style.cursor = "not-allowed";

  // Prepare the payload matching your sheet columns
  const payload = {
    name: techName,
    preflight: getStatus(1),
    inflight: getStatus(2),
    postflight: getStatus(3)
  };

  // The Web App URL you got from the deployment
  const scriptUrl = "https://script.google.com/macros/s/AKfycbxnS1zH1nrRzHkR-DUv-T0YWsXUiFvvm5_ELPaDfDO6ZSVBSs2vbqzVDnJZgMkbK04Zrw/exec";


  try {
    const response = await fetch(scriptUrl, {
      method: 'POST',
      mode: 'no-cors', // Necessary to bypass browser security for Google Scripts
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    btn.innerText = "Submitted Successfully!";
    alert("Report submitted successfully!");
    btn.disabled = false;
    btn.innerText = "Submit Report";
    btn.style.opacity = "1";
    btn.style.cursor = "pointer";
  } catch (error) {
    console.error('Error:', error);
    alert("Failed to submit. Check your connection.");
    btn.disabled = false;
    btn.innerText = "Submit Report";
    btn.style.opacity = "1";
    btn.style.cursor = "pointer";
  }
});


renderTasks();
